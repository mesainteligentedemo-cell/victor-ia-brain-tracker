/* Victor IA Brain Tracker — Premium Unified Brand
   10 slugs: /, /projects, /reports, /team, /settings, /profile, /analytics, /integrations, /help, /admin
   Navy primary (#0A0E27) + Amber accent (#FFD60A)
   SF Pro + Inter typography, 4px spacing grid, Minimalist Luxury
*/

import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Zap, BarChart3, Users, Settings, User, AlertCircle, Grid, HelpCircle, Shield, Volume2, Mic, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import {
  initGA4,
  trackPageView,
  trackAccessibilityToggle,
  trackAccessibilityFeature,
  trackVoiceControl,
  trackChatMessage,
  trackProjectInteraction,
} from './analytics.js';

// ============================================================================
// UNIFIED BRAND DESIGN TOKENS
// ============================================================================
const DESIGN_TOKENS = {
  // Navy primary + Amber accent unified palette
  colors: {
    // Backgrounds (Navy-based dark)
    bg: '#0A0E27',           // Navy primary (darkest)
    bg1: '#0F1432',          // Navy +20% lighter
    bg2: '#151C40',          // Navy +35% lighter
    bg3: '#1B2557',          // Navy +50% lighter
    bgHover: '#202C5C',      // Navy interactive hover

    // Amber accent system
    amber: '#FFD60A',        // Amber primary
    amberLight: '#FFE146',   // Amber light (hover)
    amberDim: 'rgba(255,214,10,.12)',   // Amber subtle bg
    amberGlow: 'rgba(255,214,10,.25)',  // Amber glow effect

    // Borders (navy-based, subtle)
    border: 'rgba(255,255,255,.08)',
    borderHover: 'rgba(255,214,10,.2)',
    borderActive: 'rgba(255,214,10,.4)',

    // Text (high contrast)
    text: '#FFFFFF',          // Primary text (white)
    textSecondary: 'rgba(255,255,255,.65)',
    textTertiary: 'rgba(255,255,255,.45)',

    // Status colors (complementary)
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#06B6D4',

    // Overlays
    overlay: 'rgba(10,14,39,.8)',
    overlayStrong: 'rgba(10,14,39,.95)',
  },

  // 4px spacing grid
  spacing: {
    xs: '4px',    // 1 unit
    sm: '8px',    // 2 units
    md: '12px',   // 3 units
    lg: '16px',   // 4 units
    xl: '20px',   // 5 units
    xxl: '24px',  // 6 units
    xxxl: '32px', // 8 units
  },

  // Radius (minimalist luxury)
  radius: {
    none: '0px',
    micro: '4px',
    small: '6px',
    medium: '8px',
    large: '12px',
    xlarge: '16px',
  },

  // Typography (SF Pro + Inter)
  fonts: {
    sf: "'-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', sans-serif",
    inter: "'Inter', 'Helvetica Neue', sans-serif",
    mono: "'SF Mono', 'Menlo', 'Courier New', monospace",
  },
};

// ============================================================================
// HEADER COMPONENT (Navy + Amber unified branding)
// ============================================================================
const Header = ({ currentRoute, onMenuToggle, sidebarOpen }) => {
  const [voiceActive, setVoiceActive] = useState(false);

  const handleVoiceCommand = () => {
    const newState = !voiceActive;
    setVoiceActive(newState);
    trackAccessibilityFeature('voice_control', newState ? 'activated' : 'deactivated');
    trackVoiceControl('voice_toggle', true);
    console.log('Voice control toggled:', newState);
  };

  const getPageTitle = () => {
    const titles = {
      '/': 'Dashboard',
      '/projects': 'Proyectos',
      '/reports': 'Reportes',
      '/team': 'Equipo',
      '/settings': 'Configuración',
      '/profile': 'Mi perfil',
      '/analytics': 'Analítica',
      '/integrations': 'Integraciones',
      '/help': 'Ayuda',
      '/admin': 'Admin',
    };
    return titles[currentRoute] || 'Brain Tracker';
  };

  return (
    <header
      style={{
        background: DESIGN_TOKENS.colors.bg1,
        borderBottom: `1px solid ${DESIGN_TOKENS.colors.border}`,
        padding: `${DESIGN_TOKENS.spacing.md} ${DESIGN_TOKENS.spacing.lg}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '68px',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: DESIGN_TOKENS.spacing.md }}>
        {/* Menu toggle button with amber hover */}
        <button
          onClick={onMenuToggle}
          aria-label="Abrir menú"
          aria-expanded={sidebarOpen}
          style={{
            background: 'transparent',
            border: `1px solid transparent`,
            color: DESIGN_TOKENS.colors.text,
            cursor: 'pointer',
            padding: DESIGN_TOKENS.spacing.sm,
            borderRadius: DESIGN_TOKENS.radius.small,
            transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = DESIGN_TOKENS.colors.amberDim;
            e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.borderHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'transparent';
          }}
          title="Menu"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Page title */}
        <h1
          style={{
            fontSize: '16px',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: DESIGN_TOKENS.colors.text,
            margin: 0,
            fontFamily: DESIGN_TOKENS.fonts.sf,
          }}
        >
          {getPageTitle()}
        </h1>
      </div>

      {/* Voice control button with amber accent */}
      <button
        onClick={handleVoiceCommand}
        aria-label="Controlar con voz"
        aria-pressed={voiceActive}
        style={{
          background: voiceActive ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.bg2,
          border: `1px solid ${voiceActive ? DESIGN_TOKENS.colors.amberLight : DESIGN_TOKENS.colors.border}`,
          color: voiceActive ? DESIGN_TOKENS.colors.bg : DESIGN_TOKENS.colors.text,
          cursor: 'pointer',
          padding: `${DESIGN_TOKENS.spacing.xs} ${DESIGN_TOKENS.spacing.md}`,
          borderRadius: DESIGN_TOKENS.radius.small,
          display: 'flex',
          alignItems: 'center',
          gap: DESIGN_TOKENS.spacing.xs,
          fontSize: '12px',
          fontWeight: 600,
          transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
          fontFamily: DESIGN_TOKENS.fonts.inter,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
        onMouseEnter={(e) => {
          if (voiceActive) {
            e.currentTarget.style.background = DESIGN_TOKENS.colors.amberLight;
            e.currentTarget.style.boxShadow = `0 8px 24px ${DESIGN_TOKENS.colors.amberGlow}`;
          } else {
            e.currentTarget.style.background = DESIGN_TOKENS.colors.bg3;
            e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.borderHover;
          }
        }}
        onMouseLeave={(e) => {
          if (voiceActive) {
            e.currentTarget.style.background = DESIGN_TOKENS.colors.amber;
            e.currentTarget.style.boxShadow = 'none';
          } else {
            e.currentTarget.style.background = DESIGN_TOKENS.colors.bg2;
            e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.border;
          }
        }}
        title="Voice control (20+ commands)"
      >
        {voiceActive ? <Mic size={14} /> : <Volume2 size={14} />}
        <span style={{ display: { sm: 'none', md: 'inline' } }}>Voice</span>
      </button>
    </header>
  );
};

// ============================================================================
// SIDEBAR COMPONENT (Amber accent on active items)
// ============================================================================
const Sidebar = ({ isOpen, currentRoute, onNavigate }) => {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/projects', label: 'Proyectos', icon: Grid },
    { path: '/reports', label: 'Reportes', icon: BarChart3 },
    { path: '/team', label: 'Equipo', icon: Users },
    { path: '/analytics', label: 'Analítica', icon: BarChart3 },
    { path: '/integrations', label: 'Integraciones', icon: Zap },
    { path: '/profile', label: 'Mi perfil', icon: User },
    { path: '/settings', label: 'Configuración', icon: Settings },
    { path: '/help', label: 'Ayuda', icon: HelpCircle },
    { path: '/admin', label: 'Admin', icon: Shield },
  ];

  return (
    <aside
      aria-label="Navegación principal"
      style={{
        position: 'fixed',
        top: '68px',
        left: 0,
        width: '260px',
        height: 'calc(100% - 68px)',
        background: DESIGN_TOKENS.colors.bg1,
        borderRight: `1px solid ${DESIGN_TOKENS.colors.border}`,
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        zIndex: 100,
        overflow: 'auto',
        padding: `${DESIGN_TOKENS.spacing.lg} ${DESIGN_TOKENS.spacing.md}`,
        display: 'flex',
        flexDirection: 'column',
        gap: DESIGN_TOKENS.spacing.xs,
        backdropFilter: 'blur(12px)',
      }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentRoute === item.path;
        return (
          <button
            key={item.path}
            onClick={() => {
              onNavigate(item.path);
              trackPageView(item.path, item.label);
            }}
            aria-current={isActive ? 'page' : undefined}
            style={{
              background: isActive ? DESIGN_TOKENS.colors.amberDim : 'transparent',
              border: isActive ? `1px solid ${DESIGN_TOKENS.colors.amber}` : `1px solid transparent`,
              color: isActive ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.textSecondary,
              cursor: 'pointer',
              padding: `${DESIGN_TOKENS.spacing.md} ${DESIGN_TOKENS.spacing.md}`,
              borderRadius: DESIGN_TOKENS.radius.small,
              display: 'flex',
              alignItems: 'center',
              gap: DESIGN_TOKENS.spacing.md,
              fontSize: '13px',
              fontWeight: isActive ? 600 : 500,
              transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
              textAlign: 'left',
              fontFamily: DESIGN_TOKENS.fonts.inter,
              letterSpacing: '-0.01em',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = DESIGN_TOKENS.colors.bg3;
                e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.borderHover;
                e.currentTarget.style.color = DESIGN_TOKENS.colors.text;
              } else {
                e.currentTarget.style.background = DESIGN_TOKENS.colors.amberDim;
                e.currentTarget.style.boxShadow = `inset 0 0 12px ${DESIGN_TOKENS.colors.amberGlow}`;
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.color = DESIGN_TOKENS.colors.textSecondary;
              } else {
                e.currentTarget.style.background = DESIGN_TOKENS.colors.amberDim;
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            <Icon size={16} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
};

// ============================================================================
// KPI CARD COMPONENT (Amber accent, premium hover effects)
// ============================================================================
const KPICard = ({ title, value, subtitle, trend, icon: Icon }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        background: DESIGN_TOKENS.colors.bg2,
        border: `1px solid ${isHovered ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
        borderRadius: DESIGN_TOKENS.radius.large,
        padding: DESIGN_TOKENS.spacing.lg,
        cursor: 'default',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered ? `0 16px 48px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Amber gradient top border on hover */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: isHovered ? `linear-gradient(90deg, transparent, ${DESIGN_TOKENS.colors.amber}, transparent)` : 'transparent',
          transition: 'opacity 0.3s cubic-bezier(0.4,0,0.2,1)',
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Top section: title + icon */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: DESIGN_TOKENS.spacing.lg }}>
        <h3
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1.2px',
            color: DESIGN_TOKENS.colors.textTertiary,
            textTransform: 'uppercase',
            margin: 0,
            fontFamily: DESIGN_TOKENS.fonts.inter,
          }}
        >
          {title}
        </h3>
        {Icon && (
          <Icon
            size={18}
            style={{
              color: isHovered ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.textSecondary,
              transition: 'color 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        )}
      </div>

      {/* Main value */}
      <p
        style={{
          fontSize: '36px',
          fontWeight: 700,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-1px',
          color: DESIGN_TOKENS.colors.text,
          margin: '0 0 8px 0',
        }}
      >
        {value}
      </p>

      {/* Subtitle */}
      {subtitle && (
        <p
          style={{
            fontSize: '12px',
            color: DESIGN_TOKENS.colors.textSecondary,
            margin: 0,
            fontFamily: DESIGN_TOKENS.fonts.inter,
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Trend indicator */}
      {trend && (
        <div
          style={{
            fontSize: '12px',
            color: trend.positive ? DESIGN_TOKENS.colors.success : DESIGN_TOKENS.colors.danger,
            marginTop: DESIGN_TOKENS.spacing.md,
            fontWeight: 600,
            fontFamily: DESIGN_TOKENS.fonts.inter,
            display: 'flex',
            alignItems: 'center',
            gap: DESIGN_TOKENS.spacing.xs,
          }}
        >
          {trend.positive ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}
          {trend.value}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// CHART PLACEHOLDER (Amber interactive borders)
// ============================================================================
const ChartPlaceholder = ({ title, height = '200px' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        background: DESIGN_TOKENS.colors.bg2,
        border: `1px solid ${isHovered ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
        borderRadius: DESIGN_TOKENS.radius.large,
        padding: DESIGN_TOKENS.spacing.lg,
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: DESIGN_TOKENS.spacing.lg,
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: isHovered ? `inset 0 0 20px ${DESIGN_TOKENS.colors.amberDim}` : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <BarChart3
        size={32}
        style={{
          color: isHovered ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.textSecondary,
          opacity: isHovered ? 0.8 : 0.4,
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        }}
      />
      <p
        style={{
          fontSize: '13px',
          color: isHovered ? DESIGN_TOKENS.colors.text : DESIGN_TOKENS.colors.textSecondary,
          margin: 0,
          textAlign: 'center',
          fontFamily: DESIGN_TOKENS.fonts.inter,
          transition: 'color 0.3s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {title}
      </p>
    </div>
  );
};

// ============================================================================
// INDEXEDDB PERSISTENCE LAYER
// ============================================================================
const initDB = () => {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('BrainTrackerDB', 1);

    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);

    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('messages')) {
        db.createObjectStore('messages', { keyPath: 'id', autoIncrement: true });
      }
    };
  });
};

const loadMessages = async () => {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('messages', 'readonly');
      const store = tx.objectStore('messages');
      const req = store.getAll();

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (error) {
    console.error('Error loading messages:', error);
    return [];
  }
};

const saveMessage = async (message) => {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('messages', 'readwrite');
      const store = tx.objectStore('messages');
      const req = store.add(message);

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (error) {
    console.error('Error saving message:', error);
  }
};

// ============================================================================
// CHAT COMPONENT (Memory-enabled)
// ============================================================================
const ChatComponent = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load chat history on mount
  useEffect(() => {
    const fetchMessages = async () => {
      const loadedMessages = await loadMessages();
      setMessages(loadedMessages);
    };
    fetchMessages();
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Track message sent
    trackChatMessage('user_message', inputValue.length);

    // Create user message
    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    // Save to IndexedDB
    await saveMessage(userMessage);

    // Update local state
    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        text: 'Entendido. Procesando tu solicitud...',
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };

      saveMessage(aiMessage);
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '500px',
        background: DESIGN_TOKENS.colors.bg2,
        border: `1px solid ${DESIGN_TOKENS.colors.border}`,
        borderRadius: DESIGN_TOKENS.radius.large,
        padding: DESIGN_TOKENS.spacing.lg,
        gap: DESIGN_TOKENS.spacing.md,
      }}
    >
      {/* Messages container */}
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: DESIGN_TOKENS.spacing.md,
          paddingRight: DESIGN_TOKENS.spacing.sm,
        }}
      >
        {messages.length === 0 ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: DESIGN_TOKENS.colors.textSecondary,
              fontSize: '12px',
              textAlign: 'center',
            }}
          >
            Sin mensajes aún. Inicia una conversación.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '70%',
                background: msg.sender === 'user' ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.bg3,
                color: msg.sender === 'user' ? DESIGN_TOKENS.colors.bg : DESIGN_TOKENS.colors.text,
                padding: `${DESIGN_TOKENS.spacing.md} ${DESIGN_TOKENS.spacing.lg}`,
                borderRadius: DESIGN_TOKENS.radius.medium,
                fontSize: '12px',
                wordBreak: 'break-word',
                fontFamily: DESIGN_TOKENS.fonts.inter,
              }}
            >
              {msg.text}
            </div>
          ))
        )}
        {isLoading && (
          <div
            style={{
              alignSelf: 'flex-start',
              color: DESIGN_TOKENS.colors.textSecondary,
              fontSize: '12px',
              fontStyle: 'italic',
            }}
          >
            Escribiendo...
          </div>
        )}
      </div>

      {/* Input form */}
      <form
        onSubmit={sendMessage}
        style={{
          display: 'flex',
          gap: DESIGN_TOKENS.spacing.sm,
          borderTop: `1px solid ${DESIGN_TOKENS.colors.border}`,
          paddingTop: DESIGN_TOKENS.spacing.md,
        }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe tu mensaje..."
          style={{
            flex: 1,
            background: DESIGN_TOKENS.colors.bg,
            border: `1px solid ${DESIGN_TOKENS.colors.border}`,
            borderRadius: DESIGN_TOKENS.radius.small,
            padding: `${DESIGN_TOKENS.spacing.sm} ${DESIGN_TOKENS.spacing.md}`,
            color: DESIGN_TOKENS.colors.text,
            fontSize: '12px',
            fontFamily: DESIGN_TOKENS.fonts.inter,
            outline: 'none',
            transition: 'border-color 0.25s',
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.amber)}
          onBlur={(e) => (e.currentTarget.style.borderColor = DESIGN_TOKENS.colors.border)}
          disabled={isLoading}
        />
        <button
          type="submit"
          style={{
            background: DESIGN_TOKENS.colors.amber,
            color: DESIGN_TOKENS.colors.bg,
            border: 'none',
            borderRadius: DESIGN_TOKENS.radius.small,
            padding: `${DESIGN_TOKENS.spacing.sm} ${DESIGN_TOKENS.spacing.md}`,
            fontSize: '12px',
            fontWeight: 700,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.25s',
            fontFamily: DESIGN_TOKENS.fonts.inter,
            opacity: isLoading ? 0.6 : 1,
          }}
          disabled={isLoading}
          onMouseEnter={(e) => !isLoading && (e.currentTarget.style.background = DESIGN_TOKENS.colors.amberLight)}
          onMouseLeave={(e) => (e.currentTarget.style.background = DESIGN_TOKENS.colors.amber)}
        >
          Enviar
        </button>
      </form>
    </div>
  );
};

// ============================================================================
// PAGE COMPONENTS
// ============================================================================

const HomePage = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: DESIGN_TOKENS.spacing.lg }}>
    <KPICard title="Horas hoy" value="4.5h" subtitle="En progreso" trend={{ positive: true, value: '+12%' }} icon={Zap} />
    <KPICard title="Proyectos activos" value="8" subtitle="De 12 totales" trend={{ positive: true, value: '+2' }} />
    <KPICard title="Tareas completadas" value="24" subtitle="Esta semana" trend={{ positive: true, value: '+8' }} />
    <KPICard title="Pendientes" value="6" subtitle="Urgentes hoy" trend={{ positive: false, value: '-2' }} />

    <div style={{ gridColumn: '1 / -1' }}>
      <h2
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.md,
          letterSpacing: '-0.01em',
          fontFamily: DESIGN_TOKENS.fonts.sf,
        }}
      >
        Asistente IA
      </h2>
      <ChatComponent />
    </div>

    <div style={{ gridColumn: '1 / -1' }}>
      <h2
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.md,
          letterSpacing: '-0.01em',
          fontFamily: DESIGN_TOKENS.fonts.sf,
        }}
      >
        Actividad reciente
      </h2>
      <ChartPlaceholder title="Línea de tiempo de actividad" height="160px" />
    </div>

    <div style={{ gridColumn: '1 / -1' }}>
      <h2
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.md,
          letterSpacing: '-0.01em',
          fontFamily: DESIGN_TOKENS.fonts.sf,
        }}
      >
        Próximos hitos
      </h2>
      <ChartPlaceholder title="Roadmap visual" height="140px" />
    </div>
  </div>
);

const ProjectsPage = () => {
  const [hoveredProj, setHoveredProj] = useState(null);
  const projects = ['Victor IA Website', 'Brain Tracker', 'Costa Negra', 'Influence IA'];

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Mis proyectos
      </h2>
      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {projects.map((proj) => (
          <div
            key={proj}
            style={{
              background: hoveredProj === proj ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredProj === proj ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              cursor: 'pointer',
              boxShadow: hoveredProj === proj ? `0 12px 32px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
            }}
            onClick={() => trackProjectInteraction(proj, 'opened')}
            onMouseEnter={() => {
              setHoveredProj(proj);
              trackProjectInteraction(proj, 'hovered');
            }}
            onMouseLeave={() => setHoveredProj(null)}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: DESIGN_TOKENS.colors.text, margin: '0 0 6px 0', fontFamily: DESIGN_TOKENS.fonts.inter }}>
              {proj}
            </p>
            <p style={{ fontSize: '12px', color: DESIGN_TOKENS.colors.textSecondary, margin: 0, fontFamily: DESIGN_TOKENS.fonts.inter }}>
              Estado: En progreso
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ReportsPage = () => (
  <div>
    <h2
      style={{
        fontSize: '18px',
        fontWeight: 700,
        color: DESIGN_TOKENS.colors.text,
        marginBottom: DESIGN_TOKENS.spacing.lg,
        fontFamily: DESIGN_TOKENS.fonts.sf,
        letterSpacing: '-0.02em',
      }}
    >
      Reportes
    </h2>
    <ChartPlaceholder title="Genera reportes personalizados aquí" height="300px" />
  </div>
);

const TeamPage = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  const members = ['Victor', 'Agentes IA', 'Equipo de soporte'];

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Mi equipo
      </h2>
      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {members.map((member) => (
          <div
            key={member}
            style={{
              background: hoveredMember === member ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredMember === member ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              display: 'flex',
              alignItems: 'center',
              gap: DESIGN_TOKENS.spacing.lg,
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              cursor: 'pointer',
              boxShadow: hoveredMember === member ? `0 12px 32px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
            }}
            onMouseEnter={() => setHoveredMember(member)}
            onMouseLeave={() => setHoveredMember(null)}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: hoveredMember === member ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.bg3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              <Users
                size={18}
                style={{
                  color: hoveredMember === member ? DESIGN_TOKENS.colors.bg : DESIGN_TOKENS.colors.amber,
                  transition: 'color 0.3s cubic-bezier(0.4,0,0.2,1)',
                }}
              />
            </div>
            <p
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: DESIGN_TOKENS.colors.text,
                margin: 0,
                fontFamily: DESIGN_TOKENS.fonts.inter,
              }}
            >
              {member}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const AnalyticsPage = () => (
  <div>
    <h2
      style={{
        fontSize: '18px',
        fontWeight: 700,
        color: DESIGN_TOKENS.colors.text,
        marginBottom: DESIGN_TOKENS.spacing.lg,
        fontFamily: DESIGN_TOKENS.fonts.sf,
        letterSpacing: '-0.02em',
      }}
    >
      Analítica
    </h2>
    <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.lg }}>
      <ChartPlaceholder title="Tiempo invertido por proyecto" height="200px" />
      <ChartPlaceholder title="Productividad semanal" height="200px" />
    </div>
  </div>
);

const ProfilePage = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Mi perfil
      </h2>
      <div
        style={{
          background: isHovered ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
          border: `1px solid ${isHovered ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
          borderRadius: DESIGN_TOKENS.radius.large,
          padding: DESIGN_TOKENS.spacing.xxl,
          textAlign: 'center',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          cursor: 'default',
          boxShadow: isHovered ? `0 12px 32px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${DESIGN_TOKENS.colors.amber}, ${DESIGN_TOKENS.colors.amberLight})`,
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          }}
        >
          <User size={40} style={{ color: DESIGN_TOKENS.colors.bg }} />
        </div>
        <p
          style={{
            fontSize: '18px',
            fontWeight: 700,
            color: DESIGN_TOKENS.colors.text,
            margin: '0 0 6px 0',
            fontFamily: DESIGN_TOKENS.fonts.sf,
            letterSpacing: '-0.01em',
          }}
        >
          Victor IA
        </p>
        <p
          style={{
            fontSize: '12px',
            color: DESIGN_TOKENS.colors.textSecondary,
            margin: 0,
            fontFamily: DESIGN_TOKENS.fonts.inter,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: 600,
          }}
        >
          Administrador
        </p>
      </div>
    </div>
  );
};

const SettingsPage = () => {
  const [hoveredSetting, setHoveredSetting] = useState(null);
  const [settings, setSettings] = useState({
    'Notificaciones': true,
    'Privacidad': true,
    'Tema oscuro': true,
    'Idioma': true,
  });

  const handleSettingChange = (settingName) => {
    const newValue = !settings[settingName];
    setSettings({ ...settings, [settingName]: newValue });
    // Track the setting change to GA4
    trackAccessibilityFeature(`setting_${settingName}`, newValue ? 'enabled' : 'disabled');
    console.log(`${settingName} changed to ${newValue}`);
  };

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Configuración
      </h2>
      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {Object.entries(settings).map(([setting, value]) => (
          <div
            key={setting}
            style={{
              background: hoveredSetting === setting ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredSetting === setting ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              cursor: 'pointer',
            }}
            onMouseEnter={() => setHoveredSetting(setting)}
            onMouseLeave={() => setHoveredSetting(null)}
          >
            <p
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: DESIGN_TOKENS.colors.text,
                margin: 0,
                fontFamily: DESIGN_TOKENS.fonts.inter,
              }}
            >
              {setting}
            </p>
            <input
              type="checkbox"
              checked={value}
              onChange={() => handleSettingChange(setting)}
              style={{
                cursor: 'pointer',
                accentColor: DESIGN_TOKENS.colors.amber,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const IntegrationsPage = () => {
  const [hoveredIntegration, setHoveredIntegration] = useState(null);
  const [connectedIntegrations, setConnectedIntegrations] = useState({});
  const integrations = ['Slack', 'GitHub', 'Linear', 'Figma'];

  const handleIntegrationConnect = (integration) => {
    const isConnecting = !connectedIntegrations[integration];
    setConnectedIntegrations({ ...connectedIntegrations, [integration]: isConnecting });
    trackAccessibilityFeature(`integration_${integration}`, isConnecting ? 'connected' : 'disconnected');
    console.log(`${integration} ${isConnecting ? 'connected' : 'disconnected'}`);
  };

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Integraciones
      </h2>
      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {integrations.map((integration) => (
          <div
            key={integration}
            style={{
              background: hoveredIntegration === integration ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredIntegration === integration ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              cursor: 'default',
            }}
            onMouseEnter={() => setHoveredIntegration(integration)}
            onMouseLeave={() => setHoveredIntegration(null)}
          >
            <p
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: DESIGN_TOKENS.colors.text,
                margin: 0,
                fontFamily: DESIGN_TOKENS.fonts.inter,
              }}
            >
              {integration}
            </p>
            <button
              onClick={() => handleIntegrationConnect(integration)}
              style={{
                background: connectedIntegrations[integration] ? DESIGN_TOKENS.colors.success : DESIGN_TOKENS.colors.amber,
                color: DESIGN_TOKENS.colors.bg,
                border: 'none',
                padding: `${DESIGN_TOKENS.spacing.xs} ${DESIGN_TOKENS.spacing.md}`,
                borderRadius: DESIGN_TOKENS.radius.micro,
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                fontFamily: DESIGN_TOKENS.fonts.inter,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                boxShadow: hoveredIntegration === integration ? `0 8px 24px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {connectedIntegrations[integration] ? 'Conectado' : 'Conectar'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const HelpPage = () => {
  const [hoveredFaq, setHoveredFaq] = useState(null);
  const faqs = ['¿Cómo registrar actividad?', '¿Cómo crear un proyecto?', '¿Cómo usar la IA?'];

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Ayuda
      </h2>

      {/* Info banner */}
      <div
        style={{
          background: DESIGN_TOKENS.colors.amberDim,
          border: `1px solid ${DESIGN_TOKENS.colors.amber}`,
          borderRadius: DESIGN_TOKENS.radius.large,
          padding: DESIGN_TOKENS.spacing.lg,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          display: 'flex',
          gap: DESIGN_TOKENS.spacing.lg,
        }}
      >
        <AlertCircle size={20} style={{ color: DESIGN_TOKENS.colors.amber, flexShrink: 0, marginTop: '2px' }} />
        <div>
          <p
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: DESIGN_TOKENS.colors.text,
              margin: '0 0 4px 0',
              fontFamily: DESIGN_TOKENS.fonts.inter,
            }}
          >
            Comandos de voz disponibles
          </p>
          <p
            style={{
              fontSize: '11px',
              color: DESIGN_TOKENS.colors.textSecondary,
              margin: 0,
              fontFamily: DESIGN_TOKENS.fonts.inter,
            }}
          >
            Disponibles 20+ comandos. Di "Ayuda" para más información.
          </p>
        </div>
      </div>

      {/* FAQ list */}
      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {faqs.map((faq) => (
          <div
            key={faq}
            style={{
              background: hoveredFaq === faq ? DESIGN_TOKENS.colors.amberDim : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredFaq === faq ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}
            onMouseEnter={() => setHoveredFaq(faq)}
            onMouseLeave={() => setHoveredFaq(null)}
          >
            <p
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: DESIGN_TOKENS.colors.text,
                margin: 0,
                fontFamily: DESIGN_TOKENS.fonts.inter,
              }}
            >
              {faq}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminPage = () => {
  const [hoveredAction, setHoveredAction] = useState(null);
  const actions = ['Sincronizar datos', 'Limpiar caché', 'Generar reporte', 'Exportar datos'];

  return (
    <div>
      <h2
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.text,
          marginBottom: DESIGN_TOKENS.spacing.lg,
          fontFamily: DESIGN_TOKENS.fonts.sf,
          letterSpacing: '-0.02em',
        }}
      >
        Panel de administración
      </h2>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: DESIGN_TOKENS.spacing.md, marginBottom: DESIGN_TOKENS.spacing.xxl }}>
        <KPICard title="Usuarios activos" value="124" />
        <KPICard title="Sistema uptime" value="99.9%" />
      </div>

      {/* Tools section */}
      <h3
        style={{
          fontSize: '12px',
          fontWeight: 700,
          color: DESIGN_TOKENS.colors.textSecondary,
          letterSpacing: '1.2px',
          textTransform: 'uppercase',
          margin: `0 0 ${DESIGN_TOKENS.spacing.md} 0`,
          fontFamily: DESIGN_TOKENS.fonts.inter,
        }}
      >
        Herramientas
      </h3>

      <div style={{ display: 'grid', gap: DESIGN_TOKENS.spacing.md }}>
        {actions.map((action) => (
          <button
            key={action}
            style={{
              background: hoveredAction === action ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.bg2,
              border: `1px solid ${hoveredAction === action ? DESIGN_TOKENS.colors.amber : DESIGN_TOKENS.colors.border}`,
              borderRadius: DESIGN_TOKENS.radius.large,
              padding: DESIGN_TOKENS.spacing.lg,
              color: hoveredAction === action ? DESIGN_TOKENS.colors.bg : DESIGN_TOKENS.colors.text,
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              fontFamily: DESIGN_TOKENS.fonts.inter,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              boxShadow: hoveredAction === action ? `0 12px 32px ${DESIGN_TOKENS.colors.amberGlow}` : 'none',
            }}
            onMouseEnter={() => setHoveredAction(action)}
            onMouseLeave={() => setHoveredAction(null)}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
const BrainTrackerApp = () => {
  const [currentRoute, setCurrentRoute] = useState('/');
  const [sidebarOpen, setIsOpen] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    // Initialize Google Analytics 4 on app mount
    initGA4();
    trackPageView('/', 'Dashboard');
  }, []);

  useEffect(() => {
    const handleScroll = (e) => {
      const scrolled = e.target.scrollLeft || window.scrollX;
      setParallaxOffset(scrolled * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage />;
      case '/projects':
        return <ProjectsPage />;
      case '/reports':
        return <ReportsPage />;
      case '/team':
        return <TeamPage />;
      case '/analytics':
        return <AnalyticsPage />;
      case '/profile':
        return <ProfilePage />;
      case '/settings':
        return <SettingsPage />;
      case '/integrations':
        return <IntegrationsPage />;
      case '/help':
        return <HelpPage />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: DESIGN_TOKENS.colors.bg,
        color: DESIGN_TOKENS.colors.text,
        fontFamily: DESIGN_TOKENS.fonts.inter,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Neural SVG background (parallax) */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: -1,
          opacity: 0.15,
          transform: `translateX(${parallaxOffset}px)`,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {/* Gradient orbs — Navy + Amber unified brand */}
          <defs>
            <radialGradient id="orbGrad1">
              <stop offset="0%" stopColor="#FFD60A" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FFD60A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orbGrad2">
              <stop offset="0%" stopColor="#FFE146" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFE146" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="150" r="200" fill="url(#orbGrad1)" />
          <circle cx="1200" cy="800" r="180" fill="url(#orbGrad2)" />
          <circle cx="720" cy="450" r="150" fill="url(#orbGrad1)" opacity="0.5" />
        </svg>
      </div>

      <Header currentRoute={currentRoute} onMenuToggle={() => setIsOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar isOpen={sidebarOpen} currentRoute={currentRoute} onNavigate={(path) => { setCurrentRoute(path); setIsOpen(false); }} />

        {/* Main content area — 4px spacing grid responsive */}
        <main
          style={{
            flex: 1,
            overflow: 'auto',
            padding: `${DESIGN_TOKENS.spacing.xl} ${DESIGN_TOKENS.spacing.lg}`,
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {renderPage()}
        </main>
      </div>

      {/* Footer / Mobile nav indicator */}
      <div
        style={{
          height: '1px',
          background: DESIGN_TOKENS.colors.border,
          marginTop: 'auto',
        }}
      />
    </div>
  );
};

export default BrainTrackerApp;
