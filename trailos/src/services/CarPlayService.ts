export type CarPlayConnectionState =
  | "disconnected"
  | "connecting"
  | "connected"
  | "launching"
  | "active"
  | "error";

export type CarPlayConnectionType =
  | "wired"
  | "wireless"
  | null;

export type CarPlayStatus = {
  state: CarPlayConnectionState;
  connectionType: CarPlayConnectionType;
  deviceName: string | null;
  batteryPercent: number | null;
  signalStrength: number | null;
  lastError: string | null;
};

type CarPlayListener = (status: CarPlayStatus) => void;

class CarPlayService {
  private status: CarPlayStatus = {
    state: "disconnected",
    connectionType: null,
    deviceName: null,
    batteryPercent: null,
    signalStrength: null,
    lastError: null,
  };

  private listeners = new Set<CarPlayListener>();
  private connectionTimer: number | null = null;

  subscribe(listener: CarPlayListener) {
    this.listeners.add(listener);
    listener({ ...this.status });

    return () => {
      this.listeners.delete(listener);
    };
  }

  getStatus() {
    return { ...this.status };
  }

  connect(
    connectionType: Exclude<CarPlayConnectionType, null> = "wireless",
  ) {
    this.clearTimer();

    this.status = {
      ...this.status,
      state: "connecting",
      connectionType,
      deviceName: null,
      lastError: null,
    };

    this.notify();

    this.connectionTimer = window.setTimeout(() => {
      this.status = {
        state: "connected",
        connectionType,
        deviceName: "Jackson’s iPhone",
        batteryPercent: 83,
        signalStrength: connectionType === "wireless" ? 4 : null,
        lastError: null,
      };

      this.connectionTimer = null;
      this.notify();
    }, 1500);
  }

  launch() {
    if (this.status.state !== "connected") {
      return;
    }

    this.status = {
      ...this.status,
      state: "launching",
    };

    this.notify();

    this.connectionTimer = window.setTimeout(() => {
      this.status = {
        ...this.status,
        state: "active",
      };

      this.connectionTimer = null;
      this.notify();
    }, 900);
  }

  exit() {
    if (this.status.state !== "active") {
      return;
    }

    this.status = {
      ...this.status,
      state: "connected",
    };

    this.notify();
  }

  disconnect() {
    this.clearTimer();

    this.status = {
      state: "disconnected",
      connectionType: null,
      deviceName: null,
      batteryPercent: null,
      signalStrength: null,
      lastError: null,
    };

    this.notify();
  }

  private clearTimer() {
    if (this.connectionTimer !== null) {
      window.clearTimeout(this.connectionTimer);
      this.connectionTimer = null;
    }
  }

  private notify() {
    const snapshot = { ...this.status };

    this.listeners.forEach((listener) => {
      listener(snapshot);
    });
  }
}

export const carPlayService = new CarPlayService();