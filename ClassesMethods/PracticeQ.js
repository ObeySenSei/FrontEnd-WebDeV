let data = "Secret Information";

class User {
    constructor(name,email) {
        this.name = name;
        this.email = email;
    }

    viewData() {
        console.log("data = ", data);
    }
}

let std = new User("abc", "1@gmail.com");
let std1 = new User("def", "2@gmail.com");
let std2 = new User("ghi", "3@gmail.com");


let teacher = new User("Dean", "te@gmail.com");


class Admin extends User {
    constructor(name, email) {
        super(name,email);
    }
    editData(){
        data = "Secret Information";
    }
}

let admin1 = new Admin("admin", "ad@gmail.com");