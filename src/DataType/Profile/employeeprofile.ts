enum EmployeePosition{
    Mechanic,
    AutoElectrician,
    Manager
}

interface EmployeeProfile {
    Id : string;
    UserId : string;
    Salary : number;
    EmployeePosition : EmployeePosition;
}

export {EmployeePosition, type EmployeeProfile}