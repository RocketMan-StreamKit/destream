import { DESTREAM_OVERLAY_BASE } from './constants';
import { DestreamSocketClient, ConnectionState } from './socket-client';
import { notifyConnectionStatus } from './status-notify';
import { STATUS_REASONS, type StatusReason } from './status-reason';
import { mergeDestreamParams } from './params';

const socketClient = new DestreamSocketClient();

const parseOverlayId = (url: string): string | null => {
  const trimmed = url.trim();
  if (!trimmed.startsWith(DESTREAM_OVERLAY_BASE)) return null;
  const parts = trimmed.replace(/\/+$/, '').split('/');
  const last = parts[parts.length - 1];
  if (!last) return null;
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(last) ? last : null;
};

/**
 * Mirrors the socket connection state into the status bar, including the failure reason.
 * @param state New connection state.
 * @param reason Localized reason for errors and reconnects; cleared on `online`/`connecting` without one.
 * @example onConnectionState('error', STATUS_REASONS.timeout);
 */
const onConnectionState = (state: ConnectionState, reason?: StatusReason) => {
  switch (state) {
    case 'online':
      status.Update({ current: 'online', message: undefined });
      notifyConnectionStatus('online');
      break;
    case 'error':
      status.Update({ current: 'error', message: reason });
      notifyConnectionStatus('error');
      break;
    case 'connecting':
      status.Update({ current: 'connecting', message: undefined });
      break;
    case 'offline':
      status.Update({ current: 'offline', message: reason });
      notifyConnectionStatus('offline');
      break;
  }
};

socketClient.setOnStateChange(onConnectionState);

/** Whether the socket client has been started and not stopped since. */
let socketStarted = false;

export const RegenerateConfig = () => {
  api.config.getParams().then(async params => {
    const overlayUrl = (params.overlay_url as string)?.trim() || '';
    const overlayId = overlayUrl ? parseOverlayId(overlayUrl) : null;
    const hasValidOverlay = !!overlayId;

    if (overlayId) {
      if (overlayId !== params.overlay_id) {
        await mergeDestreamParams({ overlay_id: overlayId });
      }
      socketStarted = true;
      void socketClient.start(overlayId);
    } else {
      // Stopping a client that never started would raise a "disconnected" notification.
      if (socketStarted) {
        socketStarted = false;
        socketClient.stop();
      }
      status.Update(
        overlayUrl
          ? { current: 'error', message: STATUS_REASONS.urlInvalid }
          : { current: 'offline', message: STATUS_REASONS.notConfigured }
      );
    }

    const fields: Parameters<typeof GenerateConfig>[0] = [];

    fields.push(
      {
        key: 'overlay_url',
        type: 'text',
        default: '',
        editor: {
          label: {
            en: 'Overlay Widget URL',
            ru: 'Ссылка на OBS виджет',
            uk: 'Посилання на OBS віджет',
          },
          description: {
            en: 'Paste the overlay URL from destream.net/overlays',
            ru: 'Вставьте ссылку на виджет с destream.net/overlays',
            uk: 'Вставте посилання на віджет з destream.net/overlays',
          },
          placeholder: {
            en: 'https://overlays.destream.net/550e8400-e29b-41d4-a716-446655440000',
            ru: 'https://overlays.destream.net/550e8400-e29b-41d4-a716-446655440000',
            uk: 'https://overlays.destream.net/550e8400-e29b-41d4-a716-446655440000',
          },
        },
      },
      {
        key: 'overlay_id',
        type: 'hidden',
        default: '',
      },
      {
        type: 'button',
        key: 'get_overlay_url',
        event: 'destreamOpenOverlayUrl',
        editor: {
          label: {
            en: 'Get overlay URL',
            ru: 'Получить ссылку на виджет',
            uk: 'Отримати посилання на віджет',
          },
        },
      }
    );

    if (hasValidOverlay) {
      fields.push({
        type: 'info',
        key: 'status_connected',
        editor: {
          description: {
            en: 'Overlay: ' + overlayId,
            ru: 'Виджет: ' + overlayId,
            uk: 'Віджет: ' + overlayId,
          },
        },
      });
    }

    GenerateConfig(fields);
  });
};

events.On('destreamOpenOverlayUrl', () => {
  api.openUrl('https://destream.net/overlays');
});

RegenerateConfig();

events.On('onParamsUpdated', () => {
  RegenerateConfig();
});
