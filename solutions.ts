
const  multiplyValue =(value:number, multiplier: number | number = 2): number =>{
    return value * multiplier;
}
const processInput = (value: string| number| boolean): string | number => {

    if(typeof value === "string"){
        return (value.trim().toLowerCase())
    }else if(typeof value === 'number'){
        return value*10
    }else{
        return  value === true? "Active" : "Inactive"
    }
}


type coordirnate = [number,number,string];

const formatCoordinate = (coord: coordirnate ): string =>{
    const latitude = coord[0];
    const longitude = coord[1];
    const locationName = coord[2];

    return (`Location: ${locationName} (${latitude} ${longitude} )`)

}


function concatenateArrays<T>(...arrays: T[][]): T[] {
    return arrays.flat();
}



interface Course {
    title: string,
    students: number,
    isPublished: boolean,
}
function getPopularCourses(courses: Course[], minStudents: number ): Course[] {
    return courses.filter((course) =>{
        return course.isPublished === true && course.students >= minStudents;
    })   
}




class Employee{
   protected name: string;
   private baseSalary: number;

   constructor(name: string, baseSalary: number){
    this.name = name;
    this.baseSalary = baseSalary;
   }

   getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
   }
}
class Manager extends Employee{
    private department: string;

    constructor(name:string, baseSalary: number, department:string){
        super(name, baseSalary)
        this.department = department
    }
    getRoleInfo(): string{
        return `Manager of ${this.department}: ${this.name}`
    }
}


function validateAgeAsync(age: number):Promise<string>{
    return new Promise((resolve, reject) => {
        if(age >= 18){
            setTimeout(() =>{
                resolve("Access Granted")
            },3000)
        }else{
            reject(new Error("Access Denied: Must be 18 or older"))
        }
    });
}



