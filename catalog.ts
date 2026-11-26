
interface Course {
    id: string;
    title: string;
    category: "web" | "programming" | "design";
    month: number;
}

const courses: Array<Course> = [
    {   id: "web101",
        title: "Web Development Basics",
        category: "web",
        month: 2},

    { id: "prog101",
        title: "Programming Fundamentals",
        category: "programming",
        month: 3},

    { id: "des101",
        title: "Interface Design",
        category: "design",
        month: 3},

    { id: "web201",
        title: "Accessible Web Forms",
        category: "web",
        month: 4},

    {id: "prog201",
        title: "TypeScript Basics",
        category: "programming",
        month: 5},

];

function printCourse(course: Course): void {
    console.log(course.id + " | " + course.title + " | " + course.category + " | Month " + course.month);
}

function findCourse(id: string): Course | undefined {
    for(let i = 0; i < courses.length; i++) {
        if (courses[i].id === id) {
            return courses[i];
        }
    }
    return undefined;
}
// @ts-ignore
const args = process.argv.slice(2);
const command = args[0];

if (command === "list") {
    for (let i = 0; i < courses.length; i++) {
        const course = courses[i];
        printCourse(course);
    }
} else if (command === "filter") {
    const searchText = args[1].toLowerCase();

    for (let i = 0; i < courses.length; i++) {
        const course = courses[i];
        const title = course.title.toLowerCase();
        const category = course.category.toLowerCase();

        if (title.includes(searchText)) {
            printCourse(course);
        } else if (category.includes((searchText))) {
            printCourse(course);
        }
    }

} else if (command === "details") {

    const id = args[1];
    const course = findCourse(id);

    if (course === undefined) {
        console.log("No course found with ID: " + id);
    } else {
        printCourse(course);
    }

} else if (command === "between") {
    const startMonth = Number(args[1]);
    const endMonth = Number(args[2]);

    for (let i = 0; i < courses.length; i++) {
        const course = courses[i];

        if (course.month >= startMonth) {
            if (course.month <= endMonth) {
                printCourse(course);
            }
        }
    }

} else {
    console.log("Usage: node catalog.ts list | filter <text> | details <id> | between <startMonth> <endMonth>" );
}

