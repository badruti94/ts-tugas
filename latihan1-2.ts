// soal 1
enum TaskStatus {
    PENDING,
    PROCESSING,
    COMPLETED,
    FAILED,
};

type TaskID = string | number;

type Task = {
    id: TaskID,
    namaTugas: string,
    status: TaskStatus,
    metadata: unknown,
};

const antreanTugas: Task[] = [
    {
        id: 1,
        namaTugas: 'Bangun dan rapikan tempat tidur',
        status: TaskStatus.PENDING,
        metadata: {},
    },
    {
        id: 1,
        namaTugas: 'Mandi dan sarapan',
        status: TaskStatus.PENDING,
        metadata: {},
    },
];

// soal 2
for (const tugas of antreanTugas){
    switch (tugas.status){
        case TaskStatus.PENDING:
            tugas.status = TaskStatus.PROCESSING;
            console.log(`task id: ${tugas.id} is processing`);
            break;
        case TaskStatus.COMPLETED:
            continue;
        case TaskStatus.FAILED:
            console.log(`task id: ${tugas.id} is failed`);
            break;
        default:
    }
}