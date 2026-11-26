
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
    getUsers,
    updateUser,
    deleteUser
} from '../Redux/userSlice'

function AdminUsers() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { users, loading } = useSelector(
        (state) => state.users
    )

    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')

    const [editId, setEditId] = useState(null)
    const [editName, setEditName] = useState('')
    const [editEmail, setEditEmail] = useState('')

    // Get all users
    useEffect(() => {
        dispatch(getUsers())
    }, [dispatch])

    // Search and Filter users
    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            (user.name || '').toLowerCase().includes(search.toLowerCase()) ||
            (user.email || '').toLowerCase().includes(search.toLowerCase())

        const matchesFilter =
            filter === 'all' ||
            (filter === 'active' && user.isActive && user.role !== 'admin') ||
            (filter === 'inactive' && !user.isActive && user.role !== 'admin') ||
            (filter === 'admin' && user.role === 'admin') ||
            (filter === 'user' && user.role === 'user')

        return matchesSearch && matchesFilter
    })

    // Edit user
    const handleEdit = (user) => {
        setEditId(user.id)
        setEditName(user.name || '')
        setEditEmail(user.email || '')
    }

    // Cancel editing
    const handleCancel = () => {
        setEditId(null)
        setEditName('')
        setEditEmail('')
    }

    // Save user
    const handleSave = async (user) => {
        if (!editName.trim() || !editEmail.trim()) {
            alert('Please fill all fields')
            return
        }

        const result = await dispatch(
            updateUser({
                ...user,
                name: editName.trim(),
                email: editEmail.trim()
            })
        )

        if (updateUser.fulfilled.match(result)) {
            alert('User updated successfully')
            handleCancel()
        } else {
            alert('Update failed')
        }
    }

    // Activate / Deactivate user
    const handleToggleStatus = async (user) => {
        if (user.role === 'admin') {
            alert('Admin accounts cannot be deactivated')
            return
        }

        const result = await dispatch(
            updateUser({
                ...user,
                isActive: !user.isActive
            })
        )

        if (updateUser.fulfilled.match(result)) {
            alert(
                user.isActive
                    ? 'User deactivated successfully'
                    : 'User activated successfully'
            )
        } else {
            alert('Status update failed')
        }
    }

    // Delete user
    const handleDelete = async (user) => {
        if (user.role === 'admin') {
            alert('Admin accounts cannot be deleted')
            return
        }

        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${user.name}?`
        )

        if (!confirmDelete) return

        const result = await dispatch(deleteUser(user.id))

        if (deleteUser.fulfilled.match(result)) {
            alert('User deleted successfully')
        } else {
            alert('Delete failed')
        }
    }

    // View user details
    const handleView = (user) => {
        navigate(`/admin/users/${user.id}`)
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-6">
                Manage Users
            </h1>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">

                {/* Search */}
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border p-3 rounded bg-white"
                />

                {/* Filter */}
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full md:w-56 border p-3 rounded bg-white"
                >
                    <option value="all">All Users</option>
                    <option value="active">Active Users</option>
                    <option value="inactive">Inactive Users</option>
                    <option value="admin">Admin Users</option>
                    <option value="user">Normal Users</option>
                </select>

            </div>

            {loading ? (
                <p>Loading users...</p>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-t">

                                    {/* Name */}
                                    <td className="p-3">
                                        {editId === user.id ? (
                                            <input
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className="border p-2 rounded w-full"
                                            />
                                        ) : (
                                            user.name
                                        )}
                                    </td>

                                    {/* Email */}
                                    <td className="p-3">
                                        {editId === user.id ? (
                                            <input
                                                type="email"
                                                value={editEmail}
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                className="border p-2 rounded w-full"
                                            />
                                        ) : (
                                            user.email
                                        )}
                                    </td>

                                    {/* Role */}
                                    <td className="p-3">
                                        {user.role}
                                    </td>

                                    {/* Status */}
                                    <td className="p-3">
                                        <span
                                            className={
                                                user.isActive
                                                    ? 'text-green-600 font-semibold'
                                                    : 'text-red-600 font-semibold'
                                            }
                                        >
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td className="p-3">
                                        <div className="flex gap-2 flex-wrap">

                                            {/* View */}
                                            <button
                                                onClick={() => handleView(user)}
                                                className="bg-indigo-600 text-white px-3 py-1 rounded"
                                            >
                                                View
                                            </button>

                                            {/* Edit / Save / Cancel */}
                                            {editId === user.id ? (
                                                <>
                                                    <button
                                                        onClick={() => handleSave(user)}
                                                        className="bg-green-600 text-white px-3 py-1 rounded"
                                                    >
                                                        Save
                                                    </button>

                                                    <button
                                                        onClick={handleCancel}
                                                        className="bg-gray-500 text-white px-3 py-1 rounded"
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>
                                            )}

                                            {/* Activate / Deactivate */}
                                            <button
                                                onClick={() => handleToggleStatus(user)}
                                                disabled={user.role === 'admin'}
                                                className={`text-white px-3 py-1 rounded disabled:opacity-40 ${user.isActive
                                                        ? 'bg-red-600'
                                                        : 'bg-green-600'
                                                    }`}
                                            >
                                                {user.isActive ? 'Deactivate' : 'Activate'}
                                            </button>

                                            {/* Delete */}
                                            {user.role !== 'admin' && (
                                                <button
                                                    onClick={() => handleDelete(user)}
                                                    className="bg-red-700 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>
                                            )}

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredUsers.length === 0 && (
                        <p className="p-4 text-center">
                            No users found.
                        </p>
                    )}

                </div>
            )}
        </div>
    )
}

export default AdminUsers
