type Person = {
  name: string;
  surname: string;
};

type Animal = {
  name: string;
  species: string;
};

type PersonAndAnimal = Person & Animal;
type PersonAndString = Person & string;
type PersonOrAnimal = Person | Animal;
type PersonOrString = Person | string;
type StringAndNumber = string & number;
type StringOrNumber = string | number;

function usePersonAndAnimal(x: PersonAndAnimal): void {
  console.log("PersonAndAnimal:", x.name, x.surname, x.species);
}

function usePersonAndString(x: PersonAndString): void {
  console.log("PersonAndString:", x);
}

function usePersonOrAnimal(x: PersonOrAnimal): void {
  if ("surname" in x) {
    console.log("PersonOrAnimal (Person):", x.name, x.surname);
  } else {
    console.log("PersonOrAnimal (Animal):", x.name, x.species);
  }
}

function usePersonOrString(x: PersonOrString): void {
  if (typeof x === "string") {
    console.log("PersonOrString (string):", x.toUpperCase());
  } else {
    console.log("PersonOrString (Person):", x.name, x.surname);
  }
}

function useStringAndNumber(x: StringAndNumber): void {
  console.log("StringAndNumber:", x);
}

function useStringOrNumber(x: StringOrNumber): void {
  if (typeof x === "string") {
    console.log("StringOrNumber (string):", x);
  } else {
    console.log("StringOrNumber (number):", x * 2);
  }
}

// Poprawne wywołania
usePersonAndAnimal({ name: "Azor", surname: "Kowalski", species: "dog" });
usePersonOrAnimal({ name: "Jan", surname: "Nowak" });
usePersonOrAnimal({ name: "Mruczek", species: "cat" });
usePersonOrString({ name: "Anna", surname: "Lis" });
usePersonOrString("zwykly napis");
useStringOrNumber("abc");
useStringOrNumber(42);

// Typy nieosiągalne / zredukowane do never w czystym typowaniu: 
// usePersonAndString("Jan" as PersonAndString);
// useStringAndNumber(123 as never);
