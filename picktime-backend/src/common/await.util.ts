class AwaitUtil {
    public sleep(timeMs: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, timeMs));
    }
}

export const awaitUtil = new AwaitUtil();
