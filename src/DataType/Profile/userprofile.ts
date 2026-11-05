enum UserRole{
    Admin = 0,
    Client = 1,
    Employee = 2
}
const roleTranslations: Record<UserRole, string> = {
    [UserRole.Admin]: "Администратор",
    [UserRole.Employee]: "Сатрудник",
    [UserRole.Client]: "Клиент"
};

interface User{
    Id : string;
    FirstName : string;
    LastName : string;
    Email : string;
    Role : UserRole;
}

interface MyProfile{
    Id : string;
    Email :string;
    UserRole : UserRole;
}


interface UserLog{
    Email : string;
    Password : string;
}

interface UserReg {
    FirstName : string;
    LastName : string;
    Email : string;
    Password : string;
}

function CheckUserProfile(user : User, myProfile : MyProfile) : boolean{
    if(user.Id == myProfile.Id && user.Email == myProfile.Email && user.Role == myProfile.UserRole)
        return true;

    return false;
}

export {UserRole, roleTranslations, type User, type UserLog, type UserReg, type MyProfile, CheckUserProfile}