import "./App.css";
import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import MyFooter from './components/MyFooter'
import BookList from './components/BookList'

function App() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <MyNav />
      <main className='flex-grow-1'>
        <Welcome />
        <BookList />
      </main>
      <MyFooter />
    </div>
  );
}

export default App;