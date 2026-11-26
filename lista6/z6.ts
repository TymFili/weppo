type Role = 'guest' | 'user' | 'admin' | 'superadmin';

type Book = {
  id: number;
  title: string;
  author?: string;
  pages: number;
};

// 1. Extract i Exclude
type StaffRole = Extract<Role, 'admin' | 'superadmin'>; // 'admin' | 'superadmin'
type NonAdminRole = Exclude<Role, 'admin' | 'superadmin'>; // 'guest' | 'user'

const staff: StaffRole = 'admin';
const visitor: NonAdminRole = 'guest';

// 2. Record, Required, Readonly, Partial
type RolePermissions = Record<Role, boolean>;
type FullBook = Required<Book>;         // author staje sie wymagane (string)
type FrozenBook = Readonly<Book>;     // wszystkie pola tylko do odczytu
type BookPatch = Partial<Book>;       // wszystkie pola opcjonalne

const perms: RolePermissions = {
  guest: false,
  user: true,
  admin: true,
  superadmin: true,
};

const fullBook: FullBook = {
  id: 1,
  title: 'SICP',
  author: 'SUSman i ktos tam',
  pages: 700,
};

const frozenBook: FrozenBook = {
  id: 2,
  title: 'Matematyka w dwa tygodnie',
  author: 'JMa',
  pages: 50,
};

const patch: BookPatch = {
  title: 'Matematyka w trzy tygodnie (dodano wiecej materialu)',
};

// Pick / Omit
type BookPreview = Pick<Book, 'id' | 'title'>;
type NewBookInput = Omit<Book, 'id'>;

const preview: BookPreview = {
  id: 1,
  title: 'SICP',
};

const newBook: NewBookInput = {
  title: 'abc',
  pages: 280,
};

// 4. Typy indeksowane (Indexed Access Types) — pobieranie typu pola lub elementu tablicy
type BookTitle = Book['title'];               // string
type BookTitleOrPages = Book['title' | 'pages']; // string | number
type BookItem = BookPreview[];
type SinglePreview = BookItem[number];       // BookPreview

function printTitle(title: BookTitle) {
  console.log('Tytuł:', title);
}

const previews: BookItem = [preview];
const firstPreview: SinglePreview = previews[0];

printTitle(firstPreview.title);
console.log(staff, visitor, perms.admin, fullBook.author, patch.title, newBook.title);
