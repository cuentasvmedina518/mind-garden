/**
 * Capa de sincronización con Supabase para MIND GARDEN
 * Conecta con el proyecto `nwkrbvrxpjnsqvxfptld` usando la publishable key.
 * Maneja Auth (sesión anónima automática si está habilitada, o correo/contraseña)
 * y sincronización bidireccional manteniendo localStorage como respaldo instantáneo.
 */

import { openModal, showToast, escapeHtml } from './ui.js';

export const SUPABASE_URL = 'https://nwkrbvrxpjnsqvxfptld.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_v4p9iZdXkL5hlZPPxPSXvQ_DoGCDiD9';

class SupabaseSyncService {
  constructor() {
    this.client = null;
    this.user = null;
    this.status = 'offline'; // 'offline' | 'connecting' | 'connected' | 'needs_auth' | 'error'
    this.statusMessage = 'Persistencia local activa';
    this.onStatusChange = null;
    this.storeRef = null;
  }

  setStatus(status, message) {
    this.status = status;
    this.statusMessage = message;
    if (typeof this.onStatusChange === 'function') {
      this.onStatusChange({ status, message, user: this.user });
    }
  }

  async init(storeInstance, onStatusChange) {
    this.storeRef = storeInstance;
    this.onStatusChange = onStatusChange;

    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      this.setStatus('offline', 'Sin SDK remoto (modo local)');
      return;
    }

    this.setStatus('connecting', 'Conectando a Supabase...');
    try {
      this.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });

      this.client.auth.onAuthStateChange((_event, session) => {
        const nextUser = session?.user || null;
        const prevId = this.user?.id || null;
        this.user = nextUser;
        if (nextUser && nextUser.id !== prevId) {
          this.onAuthenticated(nextUser);
        } else if (!nextUser && prevId) {
          this.setStatus('needs_auth', 'Sesión cerrada (modo local)');
        }
      });

      const { data, error } = await this.client.auth.getSession();
      if (error) throw error;

      if (data?.session?.user) {
        this.user = data.session.user;
        await this.onAuthenticated(this.user);
        return;
      }

      // Intentar sesión anónima automática (cero fricción para el IUP)
      if (typeof this.client.auth.signInAnonymously === 'function') {
        const anonRes = await this.client.auth.signInAnonymously();
        if (!anonRes.error && anonRes.data?.user) {
          this.user = anonRes.data.user;
          await this.onAuthenticated(this.user);
          return;
        }
      }

      this.setStatus('needs_auth', 'Listo para iniciar sesión');
    } catch (err) {
      console.warn('Supabase init fallback a modo local:', err?.message || err);
      this.setStatus('needs_auth', 'Modo local (inicia sesión para sincronizar)');
    }
  }

  async onAuthenticated(user) {
    if (!this.client || !this.storeRef) return;
    this.user = user;
    this.setStatus('connected', 'Supabase conectado');

    try {
      await this.syncInitialState(user);
    } catch (err) {
      console.error('Error sincronizando estado inicial con Supabase:', err);
      this.setStatus('error', 'Error de sincronización (respaldo local)');
    }
  }

  async syncInitialState(user) {
    const uid = user.id;
    const localState = this.storeRef.getState();

    // 1. Asegurar perfil
    const { data: existingProfile } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();

    if (!existingProfile) {
      await this.client.from('profiles').upsert({
        id: uid,
        display_name: localState.profile.display_name,
        participant_code: localState.profile.participant_code,
        settings: localState.settings,
      });
    }

    // 2. Cargar datos remotos del usuario
    const [goalsRes, tasksRes, plantsRes, sessionsRes, reportsRes, speciesRes] = await Promise.all([
      this.client.from('goals').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('tasks').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('plants').select('*').eq('user_id', uid).order('unlocked_at', { ascending: false }),
      this.client.from('study_sessions').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('experiment_reports').select('*').eq('user_id', uid).order('generated_at', { ascending: false }),
      this.client.from('plant_species').select('*'),
    ]);

    const remoteEmpty =
      (goalsRes.data?.length || 0) === 0 &&
      (tasksRes.data?.length || 0) === 0 &&
      (plantsRes.data?.length || 0) === 0 &&
      (sessionsRes.data?.length || 0) === 0;

    const localHasData =
      localState.goals.length > 0 ||
      localState.tasks.length > 0 ||
      localState.plants.length > 0 ||
      localState.study_sessions.length > 0;

    if (remoteEmpty && localHasData) {
      // Subir datos locales previos a la cuenta recién conectada
      await this.pushAllLocalToRemote(uid, localState);
      return;
    }

    if (!remoteEmpty || existingProfile) {
      this.storeRef.hydrateFromRemote({
        profile: existingProfile
          ? {
              id: existingProfile.id,
              display_name: existingProfile.display_name,
              participant_code: existingProfile.participant_code,
              created_at: existingProfile.created_at,
            }
          : { ...localState.profile, id: uid },
        settings: existingProfile?.settings ? { ...localState.settings, ...existingProfile.settings } : localState.settings,
        plant_species: speciesRes.data?.length ? speciesRes.data : localState.plant_species,
        goals: goalsRes.data || [],
        tasks: tasksRes.data || [],
        plants: plantsRes.data || [],
        study_sessions: sessionsRes.data || [],
        experiment_reports: reportsRes.data || [],
      });
    } else {
      this.storeRef.setUserId(uid);
    }
  }

  async pushAllLocalToRemote(uid, state) {
    this.storeRef.setUserId(uid);
    if (state.goals.length > 0) {
      await this.client.from('goals').upsert(
        state.goals.map((g) => ({ ...g, user_id: uid }))
      );
    }
    if (state.tasks.length > 0) {
      await this.client.from('tasks').upsert(
        state.tasks.map((t) => ({ ...t, user_id: uid }))
      );
    }
    if (state.plants.length > 0) {
      await this.client.from('plants').upsert(
        state.plants.map((p) => ({ ...p, user_id: uid })),
        { onConflict: 'user_id,species_id' }
      );
    }
    if (state.study_sessions.length > 0) {
      await this.client.from('study_sessions').upsert(
        state.study_sessions.map((s) => ({ ...s, user_id: uid }))
      );
    }
    if (state.experiment_reports.length > 0) {
      await this.client.from('experiment_reports').upsert(
        state.experiment_reports.map((r) => ({ ...r, user_id: uid })),
        { onConflict: 'session_id' }
      );
    }
  }

  isReady() {
    return Boolean(this.client && this.user?.id);
  }

  async upsertProfile(profile, settings) {
    if (!this.isReady()) return;
    await this.client.from('profiles').upsert({
      id: this.user.id,
      display_name: profile.display_name,
      participant_code: profile.participant_code,
      settings,
    });
  }

  async upsertGoal(goal) {
    if (!this.isReady()) return;
    await this.client.from('goals').upsert({ ...goal, user_id: this.user.id });
  }

  async deleteGoal(goalId) {
    if (!this.isReady()) return;
    await this.client.from('goals').delete().eq('id', goalId).eq('user_id', this.user.id);
  }

  async upsertTask(task) {
    if (!this.isReady()) return;
    await this.client.from('tasks').upsert({ ...task, user_id: this.user.id });
  }

  async deleteTask(taskId) {
    if (!this.isReady()) return;
    await this.client.from('tasks').delete().eq('id', taskId).eq('user_id', this.user.id);
  }

  async upsertPlant(plant) {
    if (!this.isReady()) return;
    await this.client.from('plants').upsert(
      { ...plant, user_id: this.user.id },
      { onConflict: 'user_id,species_id' }
    );
  }

  async upsertSession(session) {
    if (!this.isReady()) return;
    await this.client.from('study_sessions').upsert({ ...session, user_id: this.user.id });
  }

  async insertEvent(event) {
    if (!this.isReady()) return;
    await this.client.from('experiment_events').insert({ ...event, user_id: this.user.id });
  }

  async upsertReport(report) {
    if (!this.isReady()) return;
    await this.client.from('experiment_reports').upsert(
      { ...report, user_id: this.user.id },
      { onConflict: 'session_id' }
    );
  }

  async publishSnippetRun(run) {
    if (!this.client) return { ok: false, reason: 'no_client' };
    try {
      const payload = {
        session_id: run.session_id,
        snippet_type: run.snippet_type,
        snippet_version: run.snippet_version || 'v1.0.0',
        experiment_id: run.experiment_id,
        participant_code: String(run.participant_code || 'P-001').trim().slice(0, 32),
        status: run.status,
        config_seconds: Math.max(0, Math.round(run.config_seconds || 0)),
        planned_seconds: Math.max(0, Math.round(run.planned_seconds || 0)),
        actual_seconds: Math.max(0, Math.round(run.actual_seconds || 0)),
        error_count: Math.max(0, Math.round(run.error_count || 0)),
        tasks_completed: Math.max(0, Math.round(run.tasks_completed || 0)),
        tasks_assigned: Math.max(0, Math.round(run.tasks_assigned || 0)),
        steps_correct_pct: Math.min(100, Math.max(0, Number(run.steps_correct_pct || 0))),
        task_completed: Boolean(run.task_completed),
        incident_note: String(run.incident_note || ''),
        metrics: run.metrics || {},
      };
      const { error } = await this.client.from('snippet_experiment_runs').insert(payload);
      if (error && !String(error.message || '').toLowerCase().includes('duplicate')) {
        console.warn('Error publicando snippet_experiment_runs:', error.message);
        return { ok: false, reason: error.message };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: err?.message || 'error' };
    }
  }

  async fetchSnippetRuns(snippetType) {
    if (!this.client) return { ok: false, data: [] };
    try {
      const { data, error } = await this.client
        .from('snippet_experiment_runs')
        .select('*')
        .eq('snippet_type', snippetType)
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) {
        console.warn('Error consultando snippet_experiment_runs:', error.message);
        return { ok: false, data: [] };
      }
      return { ok: true, data: data || [] };
    } catch {
      return { ok: false, data: [] };
    }
  }

  subscribeSnippetRuns(snippetType, onInsert) {
    if (!this.client || typeof this.client.channel !== 'function') return null;
    try {
      const channel = this.client
        .channel(`snippet-runs-${snippetType}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'snippet_experiment_runs',
            filter: `snippet_type=eq.${snippetType}`,
          },
          (payload) => {
            if (typeof onInsert === 'function' && payload?.new) {
              onInsert(payload.new);
            }
          }
        )
        .subscribe();
      return () => {
        try {
          this.client.removeChannel(channel);
        } catch {
          // ignore cleanup failure
        }
      };
    } catch {
      return null;
    }
  }

  openAuthModal() {
    if (!this.client) {
      showToast('El SDK de Supabase no está disponible sin conexión.', 'error');
      return;
    }

    if (this.user && !this.user.is_anonymous) {
      openModal(
        'Cuenta Supabase conectada',
        `
          <p style="margin-bottom:12px;">Sesión activa como <strong>${escapeHtml(this.user.email || this.user.id)}</strong>.</p>
          <p style="font-size:0.86rem; color:var(--text-secondary);">Tus objetivos, tareas, plantas y sesiones se sincronizan automáticamente con Supabase.</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" id="auth-close">Cerrar</button>
            <button type="button" class="btn btn-danger" id="auth-logout">Cerrar sesión</button>
          </div>
        `,
        (root, close) => {
          root.querySelector('#auth-close')?.addEventListener('click', close);
          root.querySelector('#auth-logout')?.addEventListener('click', async () => {
            await this.client.auth.signOut();
            this.user = null;
            this.setStatus('needs_auth', 'Sesión cerrada (modo local)');
            close();
            showToast('Sesión de Supabase cerrada.');
          });
        }
      );
      return;
    }

    let mode = 'login';
    const renderBody = () => `
      <form id="sb-auth-form" style="display:flex; flex-direction:column; gap:14px;">
        <p style="font-size:0.88rem; color:var(--text-secondary);">
          Inicia sesión o crea una cuenta para guardar tu jardín y tus experimentos en la nube de Supabase.
        </p>
        <div>
          <label class="field-label" for="sb-email">Correo electrónico</label>
          <input id="sb-email" class="input" type="email" required placeholder="tu@correo.com" />
        </div>
        <div>
          <label class="field-label" for="sb-pass">Contraseña (mín. 6 caracteres)</label>
          <input id="sb-pass" class="input" type="password" minlength="6" required placeholder="••••••••" />
        </div>
        <div id="sb-auth-err" class="field-error hidden"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:6px;">
          <button type="button" class="btn btn-ghost btn-sm" id="sb-toggle-mode">
            ¿No tienes cuenta? Regístrate
          </button>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-outline" id="sb-cancel">Cancelar</button>
            <button type="submit" class="btn btn-primary" id="sb-submit">Entrar</button>
          </div>
        </div>
      </form>
    `;

    openModal('Conectar cuenta con Supabase', renderBody(), (root, close) => {
      const form = root.querySelector('#sb-auth-form');
      const toggleBtn = root.querySelector('#sb-toggle-mode');
      const submitBtn = root.querySelector('#sb-submit');
      const errEl = root.querySelector('#sb-auth-err');

      root.querySelector('#sb-cancel')?.addEventListener('click', close);

      toggleBtn?.addEventListener('click', () => {
        mode = mode === 'login' ? 'signup' : 'login';
        toggleBtn.textContent = mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión';
        submitBtn.textContent = mode === 'login' ? 'Entrar' : 'Crear cuenta';
        errEl.classList.add('hidden');
      });

      form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = root.querySelector('#sb-email').value.trim();
        const password = root.querySelector('#sb-pass').value;
        errEl.classList.add('hidden');
        submitBtn.disabled = true;

        try {
          const res =
            mode === 'login'
              ? await this.client.auth.signInWithPassword({ email, password })
              : await this.client.auth.signUp({ email, password });

          if (res.error) throw res.error;
          if (res.data?.session?.user) {
            close();
            showToast('Conectado con Supabase.');
          } else {
            errEl.textContent = 'Cuenta creada. Revisa tu correo para confirmar e inicia sesión.';
            errEl.style.color = 'var(--green-dark)';
            errEl.classList.remove('hidden');
          }
        } catch (err) {
          errEl.style.color = 'var(--error)';
          errEl.textContent = err?.message || 'No se pudo autenticar.';
          errEl.classList.remove('hidden');
        } finally {
          submitBtn.disabled = false;
        }
      });
    });
  }
}

export const supabaseSync = new SupabaseSyncService();
