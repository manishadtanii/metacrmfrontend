import { useState } from 'react';
import { Link2, Bell, Volume2, Mail, Smartphone } from 'lucide-react';
import './SettingsPage.css';

/**
 * Toggle switch component
 */
function Toggle({ checked, onChange, id }) {
  return (
    <label className="settings-toggle" htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="settings-toggle__track" />
    </label>
  );
}

/**
 * SettingsPage — Configuration & integrations placeholder
 */
export default function SettingsPage() {
  // Placeholder toggle states
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sound: true,
    sms: false,
  });

  const toggleNotif = (key) => (val) =>
    setNotifications((prev) => ({ ...prev, [key]: val }));

  // Placeholder connection data
  const isConnected = true;
  const appId = '1234567890******';
  const pageId = '108234567890123';
  const webhookUrl = 'https://your-domain.com/api/webhooks/meta';

  return (
    <div className="settings-page">
      <h1 className="settings-page__title">Settings</h1>

      {/* ---- Meta Connection ---- */}
      <div className="settings-card">
        <div className="settings-card__header">
          <Link2 size={20} className="settings-card__icon" />
          <h2 className="settings-card__title">Meta Connection</h2>
        </div>

        <div className="settings-field">
          <span className="settings-field__label">Status</span>
          <span
            className={`settings-status ${isConnected ? 'settings-status--connected' : 'settings-status--disconnected'}`}
          >
            <span className="settings-status__dot" />
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>

        <div className="settings-field">
          <span className="settings-field__label">App ID</span>
          <span className="settings-field__value settings-field__value--masked">
            {appId}
          </span>
        </div>

        <div className="settings-field">
          <span className="settings-field__label">Page ID</span>
          <span className="settings-field__value">{pageId}</span>
        </div>

        <div className="settings-field">
          <span className="settings-field__label">Webhook URL</span>
          <span className="settings-field__value settings-field__value--mono">
            {webhookUrl}
          </span>
        </div>
      </div>

      {/* ---- Notifications ---- */}
      <div className="settings-card">
        <div className="settings-card__header">
          <Bell size={20} className="settings-card__icon" />
          <h2 className="settings-card__title">Notifications</h2>
        </div>

        <div className="settings-field">
          <span className="settings-field__label">
            <Mail size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Email notifications
          </span>
          <Toggle
            id="notif-email"
            checked={notifications.email}
            onChange={toggleNotif('email')}
          />
        </div>

        <div className="settings-field">
          <span className="settings-field__label">
            <Smartphone size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Push notifications
          </span>
          <Toggle
            id="notif-push"
            checked={notifications.push}
            onChange={toggleNotif('push')}
          />
        </div>

        <div className="settings-field">
          <span className="settings-field__label">
            <Volume2 size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Sound alerts
          </span>
          <Toggle
            id="notif-sound"
            checked={notifications.sound}
            onChange={toggleNotif('sound')}
          />
        </div>

        <div className="settings-field">
          <span className="settings-field__label">
            SMS notifications
          </span>
          <Toggle
            id="notif-sms"
            checked={notifications.sms}
            onChange={toggleNotif('sms')}
          />
        </div>
      </div>
    </div>
  );
}
