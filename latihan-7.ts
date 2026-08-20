function HitungWaktuEksekusi(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log(`Method [${propertyKey}] sedang dijalankan...`);
    
}

class QueueServiceTask{
    @HitungWaktuEksekusi
    eksekusi(task: string){
        console.log(`executing task ${task}`);
    }
}