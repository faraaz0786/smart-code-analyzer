export function calculateLOC(code) {
    if (!code) return 0;
    // Split by newline and filter out empty or whitespace-only lines
    const lines = code.split(/\r\n|\n|\r/);
    const nonLocCounter = lines.filter(line => line.trim() !== '').length;
    return nonLocCounter;
}
