function hitungTotalBeban(...beban: number[]) {
    return beban.reduce((a, b) => a + b, 0);
}

function catatLog(pesan: string, level: string = "INFO") {
    console.log(`[${level}] : ${pesan}`);
}