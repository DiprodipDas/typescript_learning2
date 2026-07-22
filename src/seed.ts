export type Task = {
    id: number;
    title: string;
    completed: boolean;
}

export let tasks: Task[] = [];
export let nextId=1 ;

export function getNextId():number{
    return nextId++;
}

export function createSampleTask(): void{
    const samples: Omit <Task,"id">[]=[
        {title: "Buy Groceries", completed: true},
        {title: "Finish typescript homework", completed: false},
        {title: "Call the dentist", completed: true},
        {title: "Buy medicine for my mothar", completed: true},
];
samples.forEach((sample)=>{
    tasks.push({id: nextId++,title: sample.title, completed: sample.completed})
});

}