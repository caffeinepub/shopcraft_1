// Auto-generated stub for frontend-only app (no Motoko backend)
import type { ActorSubclass } from "@dfinity/agent";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type backendInterface = ActorSubclass<any> & {
  _initializeAccessControlWithSecret: (token: string) => Promise<void>;
};

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
  agent?: unknown;
  processError?: (e: unknown) => never;
}

export class ExternalBlob {
  constructor(
    private _getBytes: () => Promise<Uint8Array>,
    public onProgress?: (progress: number) => void,
  ) {}

  getBytes(): Promise<Uint8Array> {
    return this._getBytes();
  }

  static fromURL(url: string): ExternalBlob {
    return new ExternalBlob(async () => {
      const res = await fetch(url);
      return new Uint8Array(await res.arrayBuffer());
    });
  }
}

export async function createActor(
  _canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): Promise<backendInterface> {
  throw new Error("No backend canister configured.");
}
