import './Header.css'

function Header({filter, setFilter}) {


  return (
    <div className='header-container'>
        <div className='logo'>
            <i className="fa-solid fa-table-list"></i>
            <span>React To-Do List</span>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="School">School</option>
        </select>
    </div>
  )
}

export default Header