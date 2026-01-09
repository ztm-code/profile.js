// 1,8


/*
bom [browser object model]
local storrage practice
*/
// let lis = document.querySelectorAll("ul li");
// let exp = document.querySelector(".experiment");

// if (window.localStorage.getItem("color")) {
//         exp.style.backgroundColor = window.localStorage.getItem("color");
           
//         lis.forEach((li) => {
//           li.classList.remove("active");
//         });

//         document.querySelector(`[data-color="${window.localStorage.getItem("color")}"]`).classList.add("active");

//     }else {
//     console.log("no");
// }

// lis.forEach((li) => {
//     li.addEventListener("click", (e) => {
//         e.currentTarget.classList.add("active");
//         window.localStorage.setItem("color", e.currentTarget.dataset.color);
//         exp.style.backgroundColor = e.currentTarget.dataset.color;
//     });
// })

/*
bom [browser object model]
session storrage 
*/

// document.querySelector(".tasks").onblur = function() {
//     window.localStorage.setItem("input-tasks", this.value);
// };




/*
destructuring
*/
// let a = 1;
// let b = 2;
// let c = 3;
// let d = 4;

// let myfriends = ["Mohamed", "Ahmed", "Sayed", "Ali"];

//  [a, b, c, d, e = "zoz"] = myfriends;

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);



/*
destructuring
*/
// let myfriends = ["ahmed", "sayed", "ali", ["zoz", "gamal", ["mohamed", "eman"]]];

// console.log(myfriends[3][2][1]);

// let [, , , [a, , [, b]]] = myfriends;

// console.log(a);
// console.log(b);




/*
destructuring
*/
// let book = "video";
// let video = "book";

// let stash = book;
// book = video;

// video = stash;

// console.log(book);
// console.log(video);

// [book, video] = [video, book];
// console.log(book);
// console.log(video);

/*
destructuring
*/
// const user = {
//     thename: "zoz",
//     theage: 22,
//     thetitle: "developer",
//     thecountry: "egypt",
// }
// console.log(user.thename);
// console.log(user.theage);
// console.log(user.thetitle);
// console.log(user.thecountry);

// let thename = user.thename;
// let theage = user.theage;
// let thetitle = user.thetitle;
// let thecountry = user.thecountry;

// console.log(thename);
// console.log(theage);
// console.log(thetitle);
// console.log(thecountry);

// ({thename, theage, thetitle, thecountry} = user);

// const { thename, theage, thecountry } = user;

// console.log(thename);
// console.log(theage);
// console.log(thecountry);




/*
destructuring
*/
// const user = {
//     thename: "zoz",
//     theage: 22,
//     thetitle: "developer",
//     thecountry: "egypt",
//     thecolor: "black",
//     skills: {
//         html: 70,
//         css: 80,
//     },
// };
// const { thename: n, theage: a, thecountry, thecolor: co = "red",skills: {html: h, css} } = user;

// console.log(n);
// console.log(a);
// console.log(thecountry); 
// console.log(co); 
// console.log(`my html skill progress is ${h}`); 
// console.log(`my css skill progress is ${css}`); 

// const { html: skillone, css: skilltwo } = user.skills;

// console.log(`my html skill progress is ${skillone}`); 
// console.log(`my css skill progress is ${skilltwo}`); 






/*
destructuring
 */
// const user = {
//     thename: "zoz",
//     theage: 22,
//     skills: {
//         html: 70,
//         css: 80,
//     },
// };

// showdetails(user);


// function showdetails(obj) {
//     console.log(`your name is ${obj.thename}`);
//     console.log(`your age is ${obj.theage}`);
//     console.log(`your css skill progress is ${obj.skills.css}`);
// }


// function showdetails({thename: n, theage: a, skills: {css: c}} = user) {
//     console.log(`your name is ${n}`);
//     console.log(`your age is ${a}`);
//     console.log(`your css skill progress is ${c}`);
// }

/*
destructuring
*/
// const user = {
//     thename: "zoz",
//     theage: 22,
//     skills: ["html", "css", "javascript"],
//     addresses: {
//         egypt: "cairo",
//         ksa: "riyadh",
//     },
// };

// const {thename: n, theage: a, skills: [one, two, three], addresses: { egypt: e},} = user;

// console.log(`your name is ${n}`);
// console.log(`your age is ${a}`);
// console.log(`your  skill is ${one}, ${two}, ${three}`);
// console.log(`your live in : ${e}`)







/*
set data type
methods
*/

// let mydata = [1, 1, 1, 2, 3];
// let myuniquedata = new Set([1, 1, 1, 2, 3]);
// let myuniquedata = new Set(mydata);
// let myuniquedata = new Set().add(1).add(1).add(1).add(2).add(3);

// let myuniquedata = new Set();
// myuniquedata.add(1).add(1).add(1);
// myuniquedata.add(2).add(3).add("A");

// console.log(`is set has => A ${myuniquedata.has("A")}`);

// console.log(mydata);
// console.log(myuniquedata);

// console.log(myuniquedata.size);

// console.log(mydata[0]);
// console.log(myuniquedata[0]);

// myuniquedata.delete(1);
// console.log(myuniquedata.delete(2));
// console.log(myuniquedata);

// myuniquedata.clear();
// console.log(myuniquedata);





/*
set
weakset
*/
// let myset = new Set([1, 1, 1, 2, 3, "A", "A"]);

// console.log(myset);

// console.log(`size of elements inside set is ${myset.size}`);

// let iterotor = myset.keys();

// console.log(iterotor);
// console.log(iterotor.next().value);
// console.log(iterotor.next().value);
// console.log(iterotor.next().value);
// console.log(iterotor.next().value);
// console.log(iterotor.next());

// myset.forEach((el) => console.log(el));

// console.log("#".repeat(20));

// let myws = new WeakSet([{ A: 1, B: 2}]);

// console.log(myws);


/*
map
object
*/

// let myobj = {};
// let myemptyobject = Object.create(null);
// let mymap = new Map();

// console.log(myobj);
// console.log(myemptyobject);
// console.log(mymap);


// let mynewobject = {
//     10: "number",
//     "10": "string",
// };

// console.log(mynewobject[10]);

// let mynewmap = new Map();
// mynewmap.set(10, "number");
// mynewmap.set("10", "string");
// mynewmap.set(true, "boolean");
// mynewmap.set({a: 1, b: 2}, "object");
// mynewmap.set(function disomething() {}, "function");

// console.log(mynewmap.get(10));
// console.log(mynewmap.get("10"));

// console.log("###########");

// console.log(mynewobject);
// console.log(mynewmap);







/*
map data type
methods
*/
// let mymap = new Map([
//     [10, "number"],
//     ["name", "string"],
//     [false, "boolean"],
// ]);

// mymap.set(10, "number");
// mymap.set("name", "string");

// console.log(mymap);


// console.log(mymap.get(10));
// console.log(mymap.get("name"));
// console.log(mymap.get(false));


// console.log("####")

// console.log(mymap.has(false));

// console.log("####")

// console.log(mymap.size);

// console.log(mymap.delete("name"));

// console.log(mymap.size);

// mymap.clear();
// console.log(mymap.size);






/*
map
weakmap
*/
// let mapuser = { thename: "zoz" };

// let mymap = new Map();
// mymap.set(mapuser, "object value");

// mapuser = null;

// console.log(mymap);

// console.log("#".repeat(20));

// let wmapuser = { thename: "elzoz"};
// let myweakmap = new WeakMap();
// myweakmap.set(wmapuser, "object value");

// wmapuser = null;

// console.log(myweakmap)








/*
array methods
*/
// console.log(Array.from("elzoz"));
// console.log(Array.from("12345", function (n) {
//     return +n + +n;
// }));
// console.log(Array.from("12345", (n) => +n + +n));

// let myarray = [1, 1, 1, 2, 3, 4];

// let myset = new Set(myarray);

// console.log(Array.from(myset));

// console.log([...new Set(myarray)]);


// function af() {
//     return Array.from(arguments);
// }
// console.log(af("zoz", "tarek", "tarek", 1, 2, 3));








/*
array methods
copy
*/

// let myarray = [10, 20, 30, 40, 50, "A", "b"];

// myarray.copyWithin(3);
// myarray.copyWithin(4, 6);
// myarray.copyWithin(4, -1);
// myarray.copyWithin(1, -2);
// myarray.copyWithin(1, -2, -1);

// console.log(myarray);




/*
array methods
some
*/
// let nums = [1, 2, 3, 4, 5, 6, 7];

// let check = nums.some(function (e) {
//     console.log("test");
//     return e > 5;
// });


// let check = nums.some((e) => e > 5)
// console.log(check);

// function checkvalues(arr, val) {
//     return arr.some(function (e) {
//         return e === val;
//     })
// }
// console.log(checkvalues(nums, 20));
// console.log(checkvalues(nums, 5));

// let range = {
//     min : 10,
//     max: 20,
// };

// let checknumbersInrange = nums.some(function (e) {
//    console.log(this.min);
//    console.log(this.max);
//     return e >= this.min && e <= this.max;
// }, range);
// console.log(checknumbersInrange);









/*
array methods
every
*/
// const locations = {
//     20: "place 1",
//     30: "place 2",
//     40: "place 3",
//     50: "place 4",
// };
// let mainlocation = 15;

// let locationsarray = Object.keys(locations);
// console.log(locationsarray)

// let locationarraynumbers = locationsarray.map((n) => +n);
// console.log(locationarraynumbers);

// let check = locationarraynumbers.every(function (e) {
//     return e > this;
// }, mainlocation);

// console.log(check);









/*
spread operator
*/
// console.log("zozz")
// console.log(..."zozz")

// let myarray1 = [1, 2, 3];
// let myarray2 = [4, 5, 6];

// let allarrays = [...myarray1, ...myarray2, 7, 8,];
// console.log(allarrays);

// let copiedarray = [...myarray1];
// console.log(copiedarray);

// let allfriends = ["zoz", "tarek", "kml"];
// let thisyearfriend = ["mai", "amany"];

// allfriends.push(...thisyearfriend);
// console.log(allfriends);

// let mynums = [10, 20, 30, 40, -100, 100];
// console.log(Math.max(mynums));
// console.log(Math.max(...mynums));

// let objone = {
//     a:1,
//     d:2,
// };
// let objtwo = {
//     c:3,
//     b:4,
// };
// console.log({...objone, ...objtwo, e: 5 });








/*
regular expressions
email
Ip
phone
url
*/
// let str1 = '10 20 100 1000 5000';
// let str2 = 'zo1 zo12 zo13 zo123z zoz1234zo123';

// let invalidemail = 'zoz@@@gmail....com';
// let validemail = 'zo@nn.zo';

// let ip = '192.168.2.1';

// let url = 'zoz.org';
// let url = 'zoz.org/';
// let url = 'http://zoz.org/';
// let url = 'http://www.zoz.org/';
// let url = 'http://.zoz.org/';
// let url = 'http://.zoz.org/?facebook=1';











/*
regular expressions
syntax
*/
// let mystring = "hello ELzoz web school i love elzoz";

// let regex = /elzoz/;
// let regex = /elzoz/i;
// let regex = /elzoz/ig;
// let regex = /elzozs/ig;

// console.log(mystring.match(regex));









/*
regular expressions
ranges
*/
// let tld = "com net org info code io";
// let tldre = /(org|info|io)/ig;
// console.log(tld.match(tldre));

// let nums = "12345678910";
// let numsre = /[0-9]/g;
// console.log(nums.match(numsre));


// let notnums = "12345678910";
// let notnumsre = /[^2-6]/g;
// console.log(notnums.match(notnumsre));


// let specialnums = "1!2@3#4$5%678910";
// let specialnumsre = /[^0-9]/g;
// console.log(specialnums.match(specialnumsre));


// let practice = "zo1 zo10z zo2 zo6 zo8z";
// let practicere = /zo[3-9]z/g;
// console.log(practice.match(practicere));






/*
regular expressions
ranges
*/
// let mystring = "abcAWEdefg123!234%^&";
// let atozsmall = /[a-z]/g;
// let notatozsmall = /[^a-z]/g;
// console.log(mystring.match(atozsmall));
// console.log(mystring.match(notatozsmall));

// let atozcapital = /[A-Z]/g;
// let notatozcapital = /[^A-Z]/g;
// console.log(mystring.match(atozcapital));
// console.log(mystring.match(notatozcapital));

// let aAndcande = /[ace]/g;
// console.log(mystring.match(aAndcande));










/*
regular expressions
character classes
*/
// let email = 'z@@@g...com z@g.com z@g.net A@Z.com z-o.com z@o.org 1@1.com';
// let dot = /./g;
// let word = /\w/g;
// let notword = /\W/g;
// let valid = /\w@\w.(com|net)/g;
// console.log(email.match(dot));
// console.log(email.match(word));
// console.log(email.match(notword));
// console.log(email.match(valid));





/*
regular expressions
character classes
*/
// let nums = "tarek 15spam 25spam spam4 spam5 zoz kaml Aspamo";
// let re = /spam/ig;
// console.log(nums.match(re));
// let ree = /\bspam/ig;
// let rree = /spam\b/ig;
// let rreea = /(\bspam|spam\b)/ig;
// console.log(nums.match(ree));
// console.log(nums.match(rree));
// console.log(nums.match(rreea));

// console.log(re.test(nums));
// console.log( /(\bspam|spam\b)/ig.test("zoz"));
// console.log( /(\bspam|spam\b)/ig.test("15spam"));





/*
regular expressions
quantifiers
*/
// let mails = "z@nn.oz zoz@gmail.com elzoz@gmail.com zoz@mail.ru";
// let mailre = /\w@\w\w.oz/ig;
// let mailree = /\w+@/ig;
// let mailrree = /\w+@\w+.(com|net)/ig;
// console.log(mails.match(mailre));
// console.log(mails.match(mailree));
// console.log(mails.match(mailrree));


// let nums = "0110 10 150 05120 0560 350 00";
// let numsre = /0\d+0/ig;
// let numsree = /0\d*0/ig;
// console.log(nums.match(numsre));
// console.log(nums.match(numsree));

// let urls = "https://google.com http://www.website.net web.com";
// let urlsre = /https/ig;
// let urlsree = /https?/ig;
// let urlsrree = /(https?:\/\/)?(www.)?\w+.\w+/ig;
// console.log(urls.match(urlsre));
// console.log(urls.match(urlsree));
// console.log(urls.match(urlsrree));








/*
regular expressions
quantifiers
*/
// let serials = "s100s s3000s s50000s s9500000s";

// console.log(serials.match(/s\d{3}s/ig));
// console.log(serials.match(/s\d{4,5}s/ig));
// console.log(serials.match(/s\d{4,}s/ig));






/*
regular expressions
quantifiers
*/
// let mystring = "we love programming";
// let names = "10samaz 2ahmedz 3mohammed 4moustafaz 5gamalz";
// console.log(/ing$/ig.test(mystring));
// console.log(/^we/ig.test(mystring));
// console.log(/lz$/ig.test(names));
// console.log(/^2/ig.test(names));

// console.log(names.match(/\d\w{5}(?=z)/ig));
// console.log(names.match(/\d\w{8}(?!z)/ig));




/*
regular expressions
*/
// let txt = "we love programming and @ because @ is amazing";
// console.log(txt.replace("@", "JavaScript"));
// console.log(txt.replaceAll("@", "JavaScript"));

// let re = /@/ig;
// console.log(txt.replaceAll(re, "JavaScript"));
// console.log(txt.replaceAll(/@/ig, "JavaScript"));





/*//////////////////////////////////////////////////////////////
regular expressions
input
*/
// document.getElementById("register").onsubmit = function () {
//     let phoneinput = document.getElementById("phone").value;
//     let phonere = /\(\d{4}\)\s\d{3}-\d{4}/;
//     let validationresult = phonere.test(phoneinput);
//     console.log
//     if (validationresult === false) {
//         return false;
//     }
//     return true;
//     }









/*
oop
constructor function
*/

// function user(id, username, salary) {
//     this.i = id;
//     this.u = username;
//     this.s = salary + 1000;
// }

// let userone = new user(100, "Elzoz", 6000);
// let usertwo = new user(101, "mai", 5000);
// let userthree = new user(102, "aman", 7000);
// console.log(userone.i)
// console.log(userone.u)
// console.log(userone.s)

// const userone = {
//     id: 100,
//     username: "Elzoz",
//     salary: 6000,
// };
// const usertwo = {
//     id: 101,
//     username: "mai",
//     salary: 5000,
// };
// const userthree = {
//     id: 102,
//     username: "aman",
//     salary: 7000,
// };










/*
constructoy function
new syntax
*/
// class user {
//     constructor(id, username, salary) {
//         this.i = id;
//         this.u = username;
//         this.s = salary + 1000;
//     }
// }

// let userone = new user(100, "Elzoz", 6000);
// console.log(userone.i);
// console.log(userone.u);
// console.log(userone.s);

// console.log(userone instanceof user);
// console.log(userone.constructor === user);









/*
construtor function 
deal with properties and methods
*/
// class user {
//     constructor(id, username, salary) {
//         this.i = id;
//         this.u = username || "unknown";
//         this.s = salary < 6000 ? salary + 500 : salary;
//         this.msg = function() {
//             return `hello ${this.u} your salary is ${this.s}`
//         }
//     }
//     writemsg() {
//             return `hello ${this.u} your salary is ${this.s}`
//     }
// }

// let userone = new user(100, "Elzoz", 6000);
// let usertwo = new user(101, "mai", 5000);
// console.log(userone.u);
// console.log(userone.s);
// console.log(userone.msg());
// console.log(userone.writemsg());

// console.log(usertwo.u);
// console.log(usertwo.s);
// console.log(usertwo.msg);
// console.log(usertwo.writemsg);







/*
construtor function 
update properties
*/
// class user {
//     constructor(id, username, salary) {
//         this.i = id;
//         this.u = username;
//         this.s = salary ;
//         }
//         updatename(newname) {
//             this.u = newname;
//         }
//     }

// let userone = new user(100, "Elzoz", 6000);
// console.log(userone.u);
// userone.updatename("algan");
// console.log(userone.u)


// let strone = "Elzoz";
// let strtwo = new String("Elzoz");
// console.log(typeof strone);
// console.log(typeof strtwo);
// console.log(strone instanceof String);
// console.log(strtwo instanceof String);
// console.log(strone.constructor === String)
// console.log(strtwo.constructor === String)










/*
class
static properties
*/
// class user {
//     static count = 0;

//     constructor(id, username, salary) {
//         this.i = id;
//         this.u = username;
//         this.s = salary;
//         user.count++;
//     }
//     static sayhello() {
//         return `hello from class`
//     }
//     static countmembers() {
//         return `${this.count} members created`
//     }
// }
// let userone = new user(100, "Elzoz", 6000);
// let usertwo = new user(101, "algan", 5000);
// let userthree = new user(102, "nag", 4000);
// console.log(userone.u);
// console.log(usertwo.u);
// console.log(userone.count);
// console.log(user.count);
// console.log(user.sayhello());
// console.log(user.countmembers());







/*
class
inheritance
*/
// class user {
//     constructor(id, username) {
//         this.i = id;
//         this.u = username;
//     }
//     sayhello() {
//         return `hello ${this.u}`;
//     }
// }
// class admin extends user {
//     constructor(id, username, permussions) {
//        super(id, username);
//         this.p = permussions;
//     }
// }

// class superm extends admin {
//     constructor(id, username, permissions, ability) {
//         super(id, username, permissions);
//         this.a = ability;
//     }
// }

// let userone = new user(100, "Elzoz");
// let adminone = new admin(110, "memo", 1)
// console.log(userone.u);
// console.log(userone.sayhello());
// console.log("#######");
// console.log(adminone.i);
// console.log(adminone.u);
// console.log(adminone.p);
// console.log(adminone.sayhello());







/*
encapsulation
*/
// class user {
//     #e
//     constructor(id, username, esalary) {
//         this.i = id;
//         this.u = username;
//         this.#e = esalary;
//     }
//     getsalary() {
//         return parseInt(this.#e);
//     }
// }
// let userone = new user(100, "Elzoz", "5000 genh");
// console.log(userone.u);
// console.log(userone.getsalary() * 0.3);










/*
prototype
*/
// class user {
//     constructor(id, username, ) {
//         this.i = id;
//         this.u = username;
//     }
//     sayhello() {
//         return `sayhello ${this.u}`;
//     }
// }
// let userone = new user(100, "Elzoz");
// console.log(userone.u);

// console.log(user.prototype);

// let strone = "string"
// console.log(String.prototype);





/*
prototype
*/
// class user {
//     constructor(id, username, ) {
//         this.i = id;
//         this.u = username;
//     }
//     sayhello() {
//         return `hello ${this.u}`;
//     }
// }
// let userone = new user(100, "Elzoz");
// console.log(userone.u);
// console.log(user.prototype);
// console.log(userone);

// user.prototype.saywelcome = function () {
//     return `welcome ${this.u}`;
// };

// Object.prototype.love = "Elzoz web";

// String.prototype.adddotbeforeandafter = function () {
//     return`.${this}.`;
// };
// let mystring = "Elgan";











/*
object meta data
*/
// const myobject = {
//     a: 1,
//     b: 2,
// };

// Object.defineProperty(myobject, "c", {
//     writable: true,
//     enumerable: true,
//     configurable: true,
//     value: 3,
// });

// myobject.c = 100;

// console.log(delete myobject.c);


// for (let prop in myobject) {
//     console.log(prop, myobject[prop]);
// }


// console.log(myobject);











/*
object meta data
*/
// const myobject = {
//     a: 1,
//     b:2,
// };

// Object.defineProperties(myobject, {
//     c: {
//         configurable: true,
//         value:3,
//     },
//     d: {
//         configurable: true,
//         value:4,
//     },
//     e: {
//         configurable: true,
//         value:5,
//     },
// });

// console.log(myobject);
// console.log(Object.getOwnPropertyDescriptor(myobject, "d"));
// console.log(Object.getOwnPropertyDescriptors(myobject));












/*
date and time
*/
//  let datenow = new Date();
//  console.log(datenow);
//  console.log(Date.now());
//  let seconds = Date.now() / 1000;
//  console.log(`seconds ${seconds}`);
//  let minutes = seconds / 60;
//  console.log(`menutes ${minutes}`);
//  let hours = minutes / 60;
//  console.log(`hours ${hours}`);
//  let days = hours / 24;
//  console.log(`days ${days}`);
//  let years = days / 365;
//  console.log(`years ${years}`);







/*
date and time
*/
// let datenow = new Date();
// let birthday = new Date("mar 13, 03");
// let datediff = datenow - birthday;
// console.log(datediff);
// console.log(datediff / 1000 / 60 / 60 / 24 / 365);

// console.log(datenow);
// console.log(datenow.getTime());
// console.log(datenow.getDay());
// console.log(datenow.getFullYear());
// console.log(datenow.getMonth());
// console.log(datenow.getHours());
// console.log(datenow.getMinutes());
// console.log(datenow.getSeconds());










/*
date and time
set
*/
// let datenow = new Date();
// console.log(datenow);
// console.log("#".repeat(66));

// datenow.setMonth(13);
// console.log(datenow);











/*
date and time
format
*/
// console.log(Date.parse("mar 13 2013"));

// let date1 = new Date(0);
// console.log(date1);

// let date2 = new Date(1363125600000);
// console.log(date2);

// let date3 = new Date(2003-3-13);
// console.log(date3);

// let date4 = new Date(13);
// console.log(date4);









/*
date and time
trake
search
*/
// let start = new Date();

// for (let i = 0; i < 100000; i++) {
//     // document.write(`<div>${i}</div>`);
//     let div = document.createElement("div");
//     div.appendChild(document.createTextNode(i));
//     document.body.appendChild(div);
// }

// let end = new Date();

// let duration = end - start;
// console.log(duration)









/*
generators
*/
// function* grneratenumbers() {
//     yield 1;
//     // alert("hello after yield 1");
//     console.log("hello after yield 1");
//     yield 2;
//     yield 3;
//     yield 4;
// };
// let generator = grneratenumbers();
// console.log(typeof generator);
// console.log(generator);
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

// for (let value of grneratenumbers()) {
//     console.log(value);
// }










/*
generators
delegate generator
*/
function* generatenums() {
    yield 1;
    yield 2;
    yield 3;
};

function* generateletters() {
    yield "a";
    yield "b";
    yield "c";
};


function* generateall() {
    yield* generatenums();
    yield* generateletters();
    yield* [4, 5, 6];
};
let generator = generateall();
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
