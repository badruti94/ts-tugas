abstract class BaseService {
    protected namaLayanan: string;

    constructor(namaLayanan: string) {
        this.namaLayanan = namaLayanan
    }

    abstract eksekusi(task: string): void;
}

class QueueService extends BaseService {
    private _koneksiAktif: boolean;

    constructor(koneksiAktif: boolean, namaLayanan: string) {
        super(namaLayanan);
        this._koneksiAktif = koneksiAktif;
    }

    eksekusi(task: string): void {
        if (this._koneksiAktif) {
            console.log(`[${this.namaLayanan}]: executing ${task}`);
        }
    }
}