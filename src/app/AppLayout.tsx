import { NavLink, Outlet } from 'react-router'

export function AppLayout() {
  return (
    <div>
      <nav>
        <NavLink to="/board">Доска</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
