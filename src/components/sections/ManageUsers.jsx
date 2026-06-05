import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Filter,
  X,
  Save,
  UserCheck,
  Building2,
  Mail,
  Shield,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'react-toastify';
 
import { axiosPublic } from '@/app/api/constant';
 
const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [roles, setRoles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [selectedOrg, setSelectedOrg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
 
  // Form state
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    phone_no: '',
    roleId: '',
    organization: []
  });
 
  // Mock data - replace with actual API calls
  useEffect(() => {
    fetchUsers();
    fetchOrganizations();
    fetchRoles();
  }, []);
 
  const fetchUsers = async () => {
     try {
    const res = await axiosPublic.get('/user/get-users', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
   
    if (res.status === 200) {
          setUsers(res.data);
          console.log(res.data);
          
      setFilteredUsers(res.data);
      setLoading(false);
    }
  } catch (error) {
          toast.error(error.response.data.message||'Failed to load user');
    console.error('Error fetching User:', error);
    throw error;
  }
 
   
 
  };
 
  const fetchOrganizations = async () => {
 try {
    const res = await axiosPublic.get('/onboarding/get-organizations', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
   
    if (res.status === 200) {
    setOrganizations(res.data.organizations);
    }
  } catch (error) {
          toast.error(error.response.data.message||'Failed to load organizations');
    console.error('Error fetching organizations:', error);
    throw error;
  }
  };
 
  const fetchRoles = async () => {
 try {
    const res = await axiosPublic.get('/roles/get-roles', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (res.status === 200) {
    setRoles(res.data);
    }
  } catch (error) {
          toast.error(error.response.data.message||'Failed to load roles');
    console.error('Error fetching organizations:', error);
    throw error;
  }  
  };
 
  // Filter users by organization
  useEffect(() => {
  let filtered = [...users];

  // Filter by organization
  if (selectedOrg) {
    const orgId = Number(selectedOrg);
    filtered = filtered.filter(user =>
      user.UserOrganizations?.some(
        org => Number(org.Organization?.org_id) === orgId
      )
    );
  }

  // Filter by search term
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(user =>
      (user.first_name?.toLowerCase() ?? "").includes(term) ||
      (user.last_name?.toLowerCase() ?? "").includes(term) ||
      (user.email?.toLowerCase() ?? "").includes(term)
    );
  }

  setFilteredUsers(filtered);
}, [selectedOrg, searchTerm, users]);

 
  const handleAddUser = () => {
    setEditingUser(null);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      phone_no: '',
      roleId: '',
      organization: []
    });
    setShowForm(true);
  };
 
  const handleEditUser = (user) => {
    console.log(user);
    setEditingUser(user);
    setFormData({
        user_id:user.user_id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      password: '',
      phone_no: user.phone_no,
      roleId: user.roleId,
      organization: user.UserOrganizations.map(org => org.Organization.org_id)
    });
    console.log(formData,user.UserOrganizations.map(org => org.Organization.org_id))
    setShowForm(true);
  };
 
  const handleDeleteUser =async (userId) => {
       try {
    const res = await axiosPublic.post(`/user/delete-user/${userId}`,{}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
   
    if (res.status === 201||res.status === 200) {
              toast.success(res.data.message);
      setUsers(users.filter(user => user.user_id !== userId));
 
fetchUsers()
    }
  } catch (error) {
          toast.error(error.response.data.message||'Failed to delete user');
 
    throw error;
  }
   
  };
 
  const handleSubmit =async () => {
 
     try {
    const res = await axiosPublic.post(`${!editingUser?'/user/add-user':`/user/update-user/${formData.user_id}`}`,formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
   
    if (res.status === 201||res.status === 200) {
              toast.success(res.data.message);
 
fetchUsers()
    }
  } catch (error) {
          toast.error(error.response.data.message||'Failed to add user');
 
    console.error('Error fetching organizations:', error);
    throw error;
  }
    // Add your API call logic here
    console.log('Form submitted:', formData);
    setShowForm(false);
  };
 
  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      phone_no: '',
      roleId: '',
      organization: []
    });
  };
 
  const getRoleName = (roleId) => {
    const role = roles.find(r => r.roleId === roleId);
    return role ? role.roleName : 'Unknown';
  };
 
  const getRoleBadgeColor = (roleId) => {
    const colors = {
      1: 'bg-red-100 text-red-800',
      2: 'bg-orange-100 text-orange-800',
      3: 'bg-blue-100 text-blue-800',
      4: 'bg-green-100 text-green-800',
      5: 'bg-purple-100 text-purple-800',
      6: 'bg-yellow-100 text-yellow-800',
      7: 'bg-pink-100 text-pink-800',
      8: 'bg-indigo-100 text-indigo-800'
    };
    return colors[roleId] || 'bg-gray-100 text-gray-800';
  };
 
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }
 
  return (
    <div className="min-h-screen  text-sm">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-br from-slate-50 to-blue-50 border-b border-gray-200">
        <div className="w-full mx-auto p-2">
          <div className="mb-2">
            <div className="flex items-center gap-3 mb-1">
              {showForm && (
                <button
                  onClick={handleCancel}
                  className="p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition-colors duration-200 flex items-center gap-2 text-gray-600"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <div className="p-2.5 bg-blue-600 rounded-lg">
                <Users className="w-6 h-6 text-white"/>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {showForm ? (editingUser ? 'Edit User' : 'Add New User') : 'User Management'}
                </h1>
                <p className="text-gray-600 text-xs mt-0.5">
                  {showForm ? (editingUser ? 'Update user information and permissions' : 'Create a new team member account') : 'Manage your sales team and user accounts'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      <div className="w-full mx-auto p-2">
        {!showForm ? (
          <>
            <div className="sticky top-20 z-30 bg-white rounded-xl shadow-lg p-4 mb-4">
              <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-72 text-sm"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="relative ">
                    <Filter className="w-4 h-4 cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                   
                      className="pl-9 pr-3 py-2.5 cursor-pointer border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white w-full sm:w-56 text-sm"
                      value={selectedOrg}
                      onChange={(e) => setSelectedOrg(e.target.value)}
                    >
                      <option value="">All Organizations</option>
                      {organizations.map(org => (
                        <option key={org.org_id} value={org.org_id}>
                          {org.company_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
 
                <button
                  onClick={handleAddUser}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add User
                </button>
              </div>
            </div>
 
            <div className="bg-white rounded-xl shadow-lg overflow-hidden "style={{ height: 'calc(100vh - 200px)' }} >
              <div className="overflow-auto h-full" >
                <table className="w-full " >
                  <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Organizations
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 overflow-auto">
                    {filteredUsers.map((user, index) => (
                      <tr key={user.user_id} className={`hover:bg-gray-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs">
                              {String(user.first_name).charAt(0)}{String(user.last_name).charAt[0]}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 text-sm">
                                {user.first_name} {user.last_name ?? ''}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <Mail className="w-4 h-4" />
                            <span>{user.email}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.roleId)}`}>
                            <Shield className="w-3 h-3 mr-1" />
                            {getRoleName(user.roleId)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {user.UserOrganizations.map((org, index) => (
                              <span key={index} className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md text-xs font-medium text-gray-700">
                                <Building2 className="w-3 h-3" />
                                {org.Organization.company_name}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleEditUser(user)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                              title="Edit User"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.user_id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                              title="Delete User"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
 
                {filteredUsers.length === 0 && (
                  <div className="text-center py-8">
                    <UserCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-gray-600 mb-1">No users found</h3>
                    <p className="text-gray-500 text-sm">Try adjusting your search or filter criteria.</p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Inline User Form */
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" >
            <div className="h-full overflow-y-auto">
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Personal Information Section */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      Personal Information
                    </h3>
                   
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter first name"
                            value={formData.first_name}
                            onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter last name"
                            value={formData.last_name}
                            onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                            required
                          />
                        </div>
                      </div>
 
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="email"
                            className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="user@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                          />
                        </div>
                      </div>
 
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          maxLength='10'
                          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                          placeholder="Enter phone number"
                          value={formData.phone_no}
                          onChange={(e) => setFormData({...formData, phone_no: e.target.value})}
                        />
                      </div>
 
                      {!editingUser && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password *
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              className="w-full px-3 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                              placeholder="Create a secure password"
                              value={formData.password}
                              onChange={(e) => setFormData({...formData, password: e.target.value})}
                              required={!editingUser}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
 
                  {/* Permissions & Access Section */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Shield className="w-4 h-4 text-purple-600" />
                      </div>
                      Permissions & Access
                    </h3>
                   
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          User Role *
                        </label>
                        <select
                          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                          value={formData.roleId}
                          onChange={(e) => setFormData({...formData, roleId: parseInt(e.target.value)})}
                          required
                        >
                          <option value="">Select a role</option>
                          {roles.map(role => (
                            <option key={role.roleId} value={role.roleId}>
                              {role.roleName}
                            </option>
                          ))}
                        </select>
                      </div>
 
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Organization Access *
                        </label>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {organizations.map(org => (
                            <label key={org.org_id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200">
                              <input
                                type="checkbox"
                                checked={formData.organization.includes(org.org_id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setFormData({
                                      ...formData,
                                      organization: [...formData.organization, org.org_id]
                                    });
                                  } else {
                                    setFormData({
                                      ...formData,
                                      organization: formData.organization.filter(o => o !== org.org_id)
                                    });
                                  }
                                }}
                                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                              />
                              <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-gray-500" />
                                <span className="text-sm font-medium text-gray-700">
                                  {org.company_name}
                                </span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
 
                {/* Form Actions - Sticky at bottom */}
                <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 mt-6 -mx-6 -mb-6">
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl text-sm"
                    >
                      <Save className="w-4 h-4" />
                      {editingUser ? 'Update User' : 'Create User'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
 
export default ManageUser;
 
  