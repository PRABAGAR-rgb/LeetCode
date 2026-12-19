function isPrefixString(s: string, words: string[]): boolean {
    let result: string = "";

    for (const word of words) {
        result += word;

        if (result === s) {
            return true;
        }

        if (result.length >= s.length) {
            return false;
        }
    }

    return false;
}