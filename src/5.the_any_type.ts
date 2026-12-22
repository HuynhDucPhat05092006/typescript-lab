let sales: number = 123_456_789;
let course: string = 'TypeScript'; 
let is_published: boolean = true;
let level;
// level = 1;
// level = 'a';

// "noImplicitAny": false,
// function render(document) {
//     console.log(document);
// }

// "noImplicitAny": true,
function render(document: any) {
    console.log(document);
}