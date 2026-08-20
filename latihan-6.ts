interface ApiResponse<T> {
    statusCode: number;
    pesan: string;
    data: T;
}

function buatResponse<T>(kode: number, pesan: string, data: T): ApiResponse<T> {
    return {
        statusCode: kode,
        pesan,
        data,
    };
}

const response1 = buatResponse(201, 'sukses', "berhasil dibuat");

const data: number[] = [1, 2, 3, 4, 5];
const response2 = buatResponse(200, "sukses", data);