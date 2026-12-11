import { useRegisterSW } from "virtual:pwa-register/react";
import { PrimaryButton, SecondaryButton, Toast } from "./styles";

const UPDATE_CHECK_INTERVAL = 60 * 60 * 1000; // 1 h

// Registra o service worker e avisa quando ha nova versao ou quando o app
// ja esta disponivel offline (registerType: "prompt" no vite.config.ts).
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      setInterval(() => registration.update(), UPDATE_CHECK_INTERVAL);
    },
  });

  if (!needRefresh && !offlineReady) return null;

  const close = () => {
    setNeedRefresh(false);
    setOfflineReady(false);
  };

  return (
    <Toast role="status" aria-live="polite">
      <p>
        {needRefresh
          ? "Nova versão disponível."
          : "Aplicativo pronto para uso offline."}
      </p>
      <div className="actions">
        {needRefresh && (
          <PrimaryButton onClick={() => updateServiceWorker(true)}>
            Atualizar
          </PrimaryButton>
        )}
        <SecondaryButton onClick={close}>
          {needRefresh ? "Depois" : "OK"}
        </SecondaryButton>
      </div>
    </Toast>
  );
}
