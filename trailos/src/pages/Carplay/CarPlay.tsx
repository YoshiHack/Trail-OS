import {
  Apple,
  Battery5Bar,
  BluetoothConnected,
  Cable,
  Close,
  Launch,
  PhoneIphone,
  SignalCellularAlt,
} from "@mui/icons-material";

import { useCarPlay } from "../../hooks/useCarPlay";

export default function CarPlay() {
  const {
    status,
    connect,
    launch,
    exit,
    disconnect,
  } = useCarPlay();

  const isDisconnected = status.state === "disconnected";
  const isConnecting = status.state === "connecting";
  const isConnected = status.state === "connected";
  const isLaunching = status.state === "launching";
  const isActive = status.state === "active";

  if (isActive) {
    return (
      <section className="carplay-active-screen">
        <div className="carplay-active-toolbar">
          <div className="carplay-active-device">
            <Apple />
            <span>{status.deviceName}</span>
          </div>

          <button type="button" onClick={exit}>
            <Close />
            Exit CarPlay
          </button>
        </div>

        <div className="carplay-projection-placeholder">
          <Apple className="carplay-projection-logo" />

          <h1>CarPlay Projection</h1>

          <p>
            The live CarPlay video surface will appear here when
            the Raspberry Pi projection backend is connected.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="carplay-page">
      <header className="carplay-hero">
        <div className="carplay-logo">
          <Apple />
        </div>

        <div>
          <span className="carplay-eyebrow">
            PHONE PROJECTION
          </span>

          <h1>Apple CarPlay</h1>

          <p>
            Connect an iPhone for navigation, music, messages,
            calls and Siri.
          </p>
        </div>

        <span
          className={`carplay-state-badge state-${status.state}`}
        >
          {status.state}
        </span>
      </header>

      <div className="carplay-content-grid">
        <article className="carplay-device-card">
          <div className="carplay-device-icon">
            <PhoneIphone />
          </div>

          {isDisconnected ? (
            <>
              <span className="carplay-card-label">
                NO IPHONE CONNECTED
              </span>

              <strong>Ready to pair</strong>

              <p>
                Connect wirelessly or plug the iPhone into the
                TrailOS CarPlay USB port.
              </p>
            </>
          ) : (
            <>
              <span className="carplay-card-label">
                CONNECTED DEVICE
              </span>

              <strong>
                {status.deviceName ?? "Detecting iPhone…"}
              </strong>

              <p>
                {isConnecting
                  ? "Establishing a secure CarPlay connection…"
                  : "Your iPhone is ready to launch CarPlay."}
              </p>
            </>
          )}
        </article>

        <article className="carplay-details-card">
          <div className="carplay-detail-row">
            {status.connectionType === "wired" ? (
              <Cable />
            ) : (
              <BluetoothConnected />
            )}

            <div>
              <small>CONNECTION</small>
              <strong>
                {status.connectionType
                  ? `${status.connectionType} CarPlay`
                  : "Not connected"}
              </strong>
            </div>
          </div>

          <div className="carplay-detail-row">
            <Battery5Bar />

            <div>
              <small>IPHONE BATTERY</small>
              <strong>
                {status.batteryPercent !== null
                  ? `${status.batteryPercent}%`
                  : "Unavailable"}
              </strong>
            </div>
          </div>

          <div className="carplay-detail-row">
            <SignalCellularAlt />

            <div>
              <small>WIRELESS SIGNAL</small>
              <strong>
                {status.signalStrength !== null
                  ? `${status.signalStrength}/4`
                  : "Unavailable"}
              </strong>
            </div>
          </div>
        </article>
      </div>

      <div className="carplay-actions">
        {isDisconnected && (
          <>
            <button
              className="carplay-button primary"
              type="button"
              onClick={() => connect("wireless")}
            >
              <BluetoothConnected />
              Connect Wirelessly
            </button>

            <button
              className="carplay-button secondary"
              type="button"
              onClick={() => connect("wired")}
            >
              <Cable />
              Connect With USB
            </button>
          </>
        )}

        {isConnecting && (
          <button
            className="carplay-button secondary"
            type="button"
            onClick={disconnect}
          >
            <Close />
            Cancel Connection
          </button>
        )}

        {isConnected && (
          <>
            <button
              className="carplay-button primary"
              type="button"
              onClick={launch}
            >
              <Launch />
              Launch CarPlay
            </button>

            <button
              className="carplay-button secondary"
              type="button"
              onClick={disconnect}
            >
              <Close />
              Disconnect
            </button>
          </>
        )}

        {isLaunching && (
          <button
            className="carplay-button primary"
            type="button"
            disabled
          >
            <Apple />
            Launching CarPlay…
          </button>
        )}
      </div>
    </section>
  );
}