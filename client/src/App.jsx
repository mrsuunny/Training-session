import {useEffect, useState} from 'react'
import {api, getToken, setToken, clearToken} from './api'

function App() {
	const [places, setPlaces] = useState([])
	const [name, setName] = useState('')
	const [activity, setActivity] = useState('')
	const [error, setError] = useState('')
	const [editingID, setEditingID] = useState(null)
	const [token, setTokenState] = useState(getToken())
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')

	useEffect(() => {
		if (!token) return
		api('/places').then(({ok, data}) => {
			if (ok) setPlaces(data.data)
			else setError(data.message)
		})
	}, [token])

	const handleSubmit = (e) => {
		e.preventDefault()
		setError('')

		const isEditing = editingID !== null
		const path = isEditing ? `/places/${editingID}` : '/places'

		api(path, {
			method: isEditing ? 'PUT' : 'POST',
			body: JSON.stringify({name, activity})
		})
			.then(({ok, data}) => {
				if (!ok) {
					setError(data.message)
					return
				}
				if (isEditing) {
					setPlaces(places.map((p) => (p._id === editingID ? data : p)))
				} else {
					setPlaces([...places, data])
				}
				setEditingID(null)
				setName('')
				setActivity('')
			})
			.catch(() => setError('Could not reach server'))
	}

	const handleDelete = (id) => {
		api(`/places/${id}`, {method: 'DELETE'})
			.then(({ok, data}) => {
				if (!ok) {
					setError(data.message)
					return
				}
				setPlaces(places.filter((p) => p._id !== id))
			})
			.catch(() => setError('Could not reach server'))
	}

	const handleLogin = (e) => {
		e.preventDefault()
		setError('')
		api('/auth/login', {
			method: 'POST',
			body: JSON.stringify({email, password})
		})
			.then(({ok, data}) => {
				if (ok) {
					setToken(data.token)
					setTokenState(data.token)
					setPassword('')
				} else {
					setError(data.message)
				}
			})
			.catch(() => setError('Could not reach server'))
	}

	const handleLogout = () => {
		clearToken()
		setTokenState(null)
		setPlaces([])
	}

	if (!token) {
		return (
			<>
				{error && <p style={{color: 'red'}}>{error}</p>}
				<form onSubmit={handleLogin}>
					<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
					<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
					<button type="submit">Login</button>
				</form>
			</>
		)
	}

	return (
		<>
			<button onClick={handleLogout}>Logout</button>
			{error && <p style={{color: 'red'}}>{error}</p>}
			<form onSubmit={handleSubmit}>
				<input value={name} onChange={(e) => setName(e.target.value)} />
				<input value={activity} onChange={(e) => setActivity(e.target.value)} />
				<button type="submit">{editingID ? 'Update' : 'Add'}</button>
			</form>
			<ul>
				{places.map((place) => (
					<li key={place._id}>
						{place.name} - {place.activity}
						<button onClick={() => handleDelete(place._id)}>Delete</button>
						<button
							onClick={() => {
								setEditingID(place._id)
								setName(place.name)
								setActivity(place.activity)
							}}>
							Edit
						</button>
					</li>
				))}
			</ul>
		</>
	)
}

export default App
