// Employee Class

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

// Manager inherits from Employee using extends and super()

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    describe() {
        return `${this.name} manages the ${this.department} department and leads a team of ${this.teamSize} employees.`;
    }
}

// Company Class

class Company {
    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        for (let employee of this.employees) {
            console.log(employee.describe());
        }
    }
}

// Create Employees and Managers

let employee1 = new Employee("John", "Sales");
let employee2 = new Employee("Sarah", "Marketing");
let manager1 = new Manager("Mike", "IT", 8);

// Create Company

let company = new Company();

// Add Employees

company.addEmployee(employee1);
company.addEmployee(employee2);
company.addEmployee(manager1);

// Display Employees

company.listEmployees();
