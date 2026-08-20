interface IRepository {
    simpanData(data: any): boolean;
    ambilData(id: string): any;
}

class DatabaseRepository implements IRepository {
    simpanData(data: any): boolean {
        return true;
    }
    ambilData(id: string): any {
        return { message: 'sukses' };
    }
}