/**
 * Utilitário para gerenciar Push Notifications
 * Requer VAPID keys do servidor para funcionar
 */

/**
 * Solicita permissão para notificações push
 */
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    console.warn('Este navegador não suporta notificações');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.permission;
    return permission;
  }

  return 'denied';
}

/**
 * Registra service worker para push notifications
 * Requer VAPID public key do servidor
 */
export async function registerPushNotifications(
  vapidPublicKey: string
): Promise<PushSubscription | null> {
  try {
    // Verificar suporte
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      console.warn('Push notifications não são suportadas neste navegador');
      return null;
    }

    // Solicitar permissão
    const permission = await requestNotificationPermission();
    if (permission !== 'granted') {
      console.warn('Permissão de notificação negada');
      return null;
    }

    // Registrar service worker
    const registration = await navigator.serviceWorker.ready;

    // Verificar se já existe subscription
    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      // Criar nova subscription
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey) as BufferSource,
      });
    }

    // Enviar subscription para o servidor
    // TODO: Implementar endpoint para salvar subscription
    // await fetch('/api/push/subscribe', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(subscription),
    // });

    console.log('Push notification registrado com sucesso');
    return subscription;
  } catch (error) {
    console.error('Erro ao registrar push notifications:', error);
    return null;
  }
}

/**
 * Cancela registro de push notifications
 */
export async function unsubscribePushNotifications(): Promise<boolean> {
  try {
    if (!('serviceWorker' in navigator)) {
      return false;
    }

    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();

    if (subscription) {
      await subscription.unsubscribe();
      console.log('Push notification cancelado');
      return true;
    }

    return false;
  } catch (error) {
    console.error('Erro ao cancelar push notifications:', error);
    return false;
  }
}

/**
 * Verifica se está registrado para push notifications
 */
export async function isPushNotificationRegistered(): Promise<boolean> {
  try {
    if (!('serviceWorker' in navigator)) {
      return false;
    }

    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    return subscription !== null;
  } catch (error) {
    console.error('Erro ao verificar push notifications:', error);
    return false;
  }
}

/**
 * Converte VAPID public key de base64 URL para Uint8Array
 */
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

/**
 * Mostra notificação local (sem push)
 */
export async function showLocalNotification(
  title: string,
  options: NotificationOptions = {}
): Promise<void> {
  const permission = await requestNotificationPermission();
  
  if (permission === 'granted' && 'serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification(title, {
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-96x96.png',
      ...options,
    });
  }
}

