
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
const courses: Course[]  = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];
function getPopularCourses(courses: Course[], minStudents: number ): Course[] {
    return courses.filter((course) =>{
        return course.isPublished === true && course.students >= minStudents;
    })   
}
 getPopularCourses(courses,80)
