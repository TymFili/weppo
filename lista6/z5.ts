type User = {
  kind: 'user';
  name: string;
  age: number;
  occupation: string;
};

type Admin = {
  kind: 'admin';
  name: string;
  age: number;
  role: string;
};

type Person = User | Admin;

const persons: Person[] = [
  {
    kind: 'user',
    name: 'Jan Kowalski',
    age: 17,
    occupation: 'Student',
  },
  {
    kind: 'admin',
    name: 'Tomasz Malinowski',
    age: 20,
    role: 'Administrator',
  },
];

function isAdmin(person: Person): person is Admin {
  return person.kind === 'admin';
}

function isUser(person: Person): person is User {
  return person.kind === 'user';
}

function logPerson(person: Person) {
  let additionalInformation: string = '';
  if (isAdmin(person)) {
    additionalInformation = person.role;
  }
  if (isUser(person)) {
    additionalInformation = person.occupation;
  }
  console.log(` - ${person.name}, ${person.age}, ${additionalInformation}`);
}

persons.forEach(logPerson);

// zwykle :: boolean nie zaweza typu person w if (isAdmin(person)); trzeba uzyc "person is Admin".
// w tresci jest napisane isPerson, to chyba blad?
