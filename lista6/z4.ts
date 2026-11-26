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

function logPerson(person: Person) {
  let additionalInformation: string;
  if (person.kind === 'admin') {
    additionalInformation = person.role;
  } else {
    additionalInformation = person.occupation;
  }
  console.log(` - ${person.name}, ${person.age}, ${additionalInformation}`);
}

persons.forEach(logPerson);

// dodalismy kind: ..., warunek if(person.kind === "admin") i zmienilismy niektore znaki, bo kopiujac je z PDFa pojawialy sie problemy
