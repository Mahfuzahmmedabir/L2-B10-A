# What are the core differences between type aliases and interface in TypeScript? When should you choose one over the other?

## 1. Type vs Interface

First of all we have to know why we use type and interface.

you will build a software, There are many users and each user will have\
some information

-   name
-   age
-   email

if you use javascript you can creact a object but in typescript you can\
ensure object proparty's data types.

## 2. What is Type Alias?

with type you can make a coustom type.

**Example:**

``` typescript
type User = {
    name: string,
    age: number,
    email: string,
}
```

There

-   type are typescript keyword.
-   User is a your coustom type's name.
-   name string it must be string.
-   age number it must be number.

now you can create a object with type.

``` typescript
const user: User = {
    name: "Mahfuz"
    age: 22,
    email: mahfuz.abir06@gmail.com
}
```

**main idea**

create one User type and you can use same Property type on other object.

## 3. Core differences between type aliases and interface.

**type**

-   You can create a rule to accept any one of multiple types with type

**interface**

-   Suppose you have a Person. Now you want to create an Employee,
    which\
    will have all the properties of Person and one additional property.

**interface**

This is a special feature of Interface.

If you write multiple interfaces with the same name, TypeScript
combines\
their properties together.

## 4. When you use which one?

**when You can use Interface?**

-   You have to create a Object Structure.
-   Extend other interface.
-   whene you need Declaration Merging.

**when you can use type?**

-   you have to create Union Type.
-   Multiple types must be declared together.
