interface Layoutprops {
	children: React.ReactNode
}

const Layout = ({children}: Layoutprops) => {
	return (
		<div className='min-h-screen flex items-center justify-center'>
			{children}
		</div>
	)
}
export default Layout
