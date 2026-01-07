import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import UserFilters from './components/UserFilters';
import UserCard from './components/UserCard';
import UserDetailPanel from './components/UserDetailPanel';
import BulkOperationsToolbar from './components/BulkOperationsToolbar';
import ImportUsersModal from './components/ImportUsersModal';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const UserAccountManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(20);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [savedPresets, setSavedPresets] = useState([]);
  const [isOnline, setIsOnline] = useState(true);

  // Mock user data
  const mockUsers = [
    {
      id: 1,
      name: "John Anderson",
      email: "john.anderson@company.com",
      department: "engineering",
      role: "manager",
      status: "active",
      bookingQuota: 30,
      bookingsThisMonth: 18,
      totalBookings: 245,
      lastLogin: "2025-01-05 14:30:00",
      createdAt: "2024-06-15"
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      email: "sarah.mitchell@company.com",
      department: "marketing",
      role: "employee",
      status: "active",
      bookingQuota: 20,
      bookingsThisMonth: 12,
      totalBookings: 156,
      lastLogin: "2025-01-05 09:15:00",
      createdAt: "2024-08-22"
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      email: "michael.rodriguez@company.com",
      department: "sales",
      role: "employee",
      status: "active",
      bookingQuota: 25,
      bookingsThisMonth: 22,
      totalBookings: 189,
      lastLogin: "2025-01-04 16:45:00",
      createdAt: "2024-03-10"
    },
    {
      id: 4,
      name: "Emily Chen",
      email: "emily.chen@company.com",
      department: "hr",
      role: "manager",
      status: "active",
      bookingQuota: 35,
      bookingsThisMonth: 28,
      totalBookings: 312,
      lastLogin: "2025-01-05 11:20:00",
      createdAt: "2024-01-08"
    },
    {
      id: 5,
      name: "David Thompson",
      email: "david.thompson@company.com",
      department: "finance",
      role: "employee",
      status: "inactive",
      bookingQuota: 15,
      bookingsThisMonth: 0,
      totalBookings: 67,
      lastLogin: "2024-12-20 13:30:00",
      createdAt: "2024-09-05"
    },
    {
      id: 6,
      name: "Lisa Wang",
      email: "lisa.wang@company.com",
      department: "operations",
      role: "admin",
      status: "active",
      bookingQuota: 50,
      bookingsThisMonth: 35,
      totalBookings: 428,
      lastLogin: "2025-01-05 15:10:00",
      createdAt: "2023-11-12"
    },
    {
      id: 7,
      name: "Robert Johnson",
      email: "robert.johnson@company.com",
      department: "engineering",
      role: "employee",
      status: "suspended",
      bookingQuota: 20,
      bookingsThisMonth: 5,
      totalBookings: 98,
      lastLogin: "2024-12-28 10:45:00",
      createdAt: "2024-07-18"
    },
    {
      id: 8,
      name: "Amanda Davis",
      email: "amanda.davis@company.com",
      department: "marketing",
      role: "manager",
      status: "active",
      bookingQuota: 30,
      bookingsThisMonth: 24,
      totalBookings: 267,
      lastLogin: "2025-01-05 12:00:00",
      createdAt: "2024-04-03"
    },
    {
      id: 9,
      name: "James Wilson",
      email: "james.wilson@company.com",
      department: "sales",
      role: "employee",
      status: "active",
      bookingQuota: 25,
      bookingsThisMonth: 19,
      totalBookings: 203,
      lastLogin: "2025-01-05 08:30:00",
      createdAt: "2024-05-20"
    },
    {
      id: 10,
      name: "Jennifer Brown",
      email: "jennifer.brown@company.com",
      department: "hr",
      role: "employee",
      status: "active",
      bookingQuota: 20,
      bookingsThisMonth: 14,
      totalBookings: 134,
      lastLogin: "2025-01-04 17:20:00",
      createdAt: "2024-10-15"
    }
  ];

  useEffect(() => {
    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
  }, []);

  // Handle user selection
  const handleUserSelect = (userId, isSelected) => {
    if (isSelected) {
      setSelectedUsers([...selectedUsers, userId]);
    } else {
      setSelectedUsers(selectedUsers?.filter(id => id !== userId));
    }
  };

  const handleSelectAll = (isSelected) => {
    if (isSelected) {
      setSelectedUsers(filteredUsers?.map(user => user?.id));
    } else {
      setSelectedUsers([]);
    }
  };

  // Handle user operations
  const handleUserUpdate = (userId, updateData) => {
    const updatedUsers = users?.map(user => 
      user?.id === userId ? { ...user, ...updateData } : user
    );
    setUsers(updatedUsers);
    applyFiltersAndSort(updatedUsers);
  };

  const handleUserDelete = (userId) => {
    const updatedUsers = users?.filter(user => user?.id !== userId);
    setUsers(updatedUsers);
    setSelectedUsers(selectedUsers?.filter(id => id !== userId));
    applyFiltersAndSort(updatedUsers);
  };

  const handleBulkUpdate = (userIds, updateData) => {
    const updatedUsers = users?.map(user => 
      userIds?.includes(user?.id) ? { ...user, ...updateData } : user
    );
    setUsers(updatedUsers);
    setSelectedUsers([]);
    applyFiltersAndSort(updatedUsers);
  };

  const handleBulkDelete = (userIds) => {
    const updatedUsers = users?.filter(user => !userIds?.includes(user?.id));
    setUsers(updatedUsers);
    setSelectedUsers([]);
    applyFiltersAndSort(updatedUsers);
  };

  // Handle filtering and sorting
  const applyFiltersAndSort = (userList, filters = {}) => {
    let filtered = [...userList];

    // Apply filters
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(user => 
        user?.name?.toLowerCase()?.includes(searchTerm) ||
        user?.email?.toLowerCase()?.includes(searchTerm)
      );
    }

    if (filters?.department) {
      filtered = filtered?.filter(user => user?.department === filters?.department);
    }

    if (filters?.role) {
      filtered = filtered?.filter(user => user?.role === filters?.role);
    }

    if (filters?.status) {
      filtered = filtered?.filter(user => user?.status === filters?.status);
    }

    if (filters?.lastLoginDays) {
      const daysAgo = new Date();
      daysAgo?.setDate(daysAgo?.getDate() - parseInt(filters?.lastLoginDays));
      filtered = filtered?.filter(user => new Date(user.lastLogin) >= daysAgo);
    }

    if (filters?.bookingActivity) {
      filtered = filtered?.filter(user => {
        const usage = (user?.bookingsThisMonth / user?.bookingQuota) * 100;
        switch (filters?.bookingActivity) {
          case 'high': return usage >= 80;
          case 'medium': return usage >= 50 && usage < 80;
          case 'low': return usage > 0 && usage < 50;
          case 'none': return usage === 0;
          default: return true;
        }
      });
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortBy];
      let bValue = b?.[sortBy];

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    setFilteredUsers(filtered);
    setCurrentPage(1);
  };

  const handleFilterChange = (filters) => {
    applyFiltersAndSort(users, filters);
  };

  const handleSavePreset = (name, filters) => {
    const newPreset = {
      id: Date.now(),
      name,
      filters
    };
    setSavedPresets([...savedPresets, newPreset]);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    applyFiltersAndSort(users);
  };

  const handleImportUsers = (results) => {
    // Mock adding imported users
    const newUsers = Array.from({ length: results?.successful }, (_, i) => ({
      id: users?.length + i + 1,
      name: `Imported User ${i + 1}`,
      email: `imported.user${i + 1}@company.com`,
      department: "engineering",
      role: "employee",
      status: "active",
      bookingQuota: 20,
      bookingsThisMonth: 0,
      totalBookings: 0,
      lastLogin: "Never",
      createdAt: new Date()?.toISOString()?.split('T')?.[0]
    }));

    const updatedUsers = [...users, ...newUsers];
    setUsers(updatedUsers);
    applyFiltersAndSort(updatedUsers);
  };

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers?.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers?.length / usersPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Statistics
  const stats = {
    total: users?.length,
    active: users?.filter(u => u?.status === 'active')?.length,
    inactive: users?.filter(u => u?.status === 'inactive')?.length,
    suspended: users?.filter(u => u?.status === 'suspended')?.length
  };

  return (
    <>
      <Helmet>
        <title>User Account Management - BrutalistBooker</title>
        <meta name="description" content="Comprehensive user account management with role assignments, permissions, and bulk operations for efficient administration." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole="admin" isOnline={isOnline} />
        
        <main className="pt-4 brutalist-transition">
          <div className="p-4 space-y-4">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading font-900 text-3xl text-foreground mb-2">
                  USER ACCOUNT MANAGEMENT
                </h1>
                <p className="text-muted-foreground font-mono">
                  MANAGE USER ACCOUNTS, PERMISSIONS, AND SYSTEM ACCESS
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setShowImportModal(true)}
                  iconName="Upload"
                  iconSize={16}
                >
                  Import Users
                </Button>
                <Button
                  variant="default"
                  iconName="UserPlus"
                  iconSize={16}
                >
                  Add User
                </Button>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-card brutalist-border border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-heading font-700 text-card-foreground">
                      {stats?.total}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground uppercase">
                      Total Users
                    </div>
                  </div>
                  <Icon name="Users" size={24} className="text-muted-foreground" />
                </div>
              </div>

              <div className="bg-card brutalist-border border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-heading font-700 text-success">
                      {stats?.active}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground uppercase">
                      Active Users
                    </div>
                  </div>
                  <Icon name="CheckCircle" size={24} className="text-success" />
                </div>
              </div>

              <div className="bg-card brutalist-border border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-heading font-700 text-muted-foreground">
                      {stats?.inactive}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground uppercase">
                      Inactive Users
                    </div>
                  </div>
                  <Icon name="Pause" size={24} className="text-muted-foreground" />
                </div>
              </div>

              <div className="bg-card brutalist-border border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-heading font-700 text-destructive">
                      {stats?.suspended}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground uppercase">
                      Suspended Users
                    </div>
                  </div>
                  <Icon name="XCircle" size={24} className="text-destructive" />
                </div>
              </div>
            </div>

            {/* Filters */}
            <UserFilters
              onFilterChange={handleFilterChange}
              onSavePreset={handleSavePreset}
              savedPresets={savedPresets}
            />

            {/* Bulk Operations */}
            <BulkOperationsToolbar
              selectedUsers={selectedUsers}
              onBulkUpdate={handleBulkUpdate}
              onBulkDelete={handleBulkDelete}
              onClearSelection={() => setSelectedUsers([])}
              totalUsers={filteredUsers?.length}
            />

            {/* User List Header */}
            <div className="bg-card brutalist-border border-border">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers?.length === currentUsers?.length && currentUsers?.length > 0}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                    className="w-4 h-4 brutalist-border border-border bg-background"
                  />
                  <span className="font-mono text-sm text-muted-foreground">
                    SHOWING {indexOfFirstUser + 1}-{Math.min(indexOfLastUser, filteredUsers?.length)} OF {filteredUsers?.length} USERS
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm font-mono text-muted-foreground">SORT BY:</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('name')}
                    className={sortBy === 'name' ? 'bg-muted' : ''}
                  >
                    Name {sortBy === 'name' && (
                      <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} className="ml-1" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('department')}
                    className={sortBy === 'department' ? 'bg-muted' : ''}
                  >
                    Department {sortBy === 'department' && (
                      <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} className="ml-1" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort('lastLogin')}
                    className={sortBy === 'lastLogin' ? 'bg-muted' : ''}
                  >
                    Last Login {sortBy === 'lastLogin' && (
                      <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} className="ml-1" />
                    )}
                  </Button>
                </div>
              </div>

              {/* User Cards */}
              <div className="p-4 space-y-4">
                {currentUsers?.map((user) => (
                  <UserCard
                    key={user?.id}
                    user={user}
                    onUpdate={handleUserUpdate}
                    onDelete={handleUserDelete}
                    isSelected={selectedUsers?.includes(user?.id)}
                    onSelect={handleUserSelect}
                    canEdit={true}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between p-4 border-t border-border">
                  <div className="text-sm font-mono text-muted-foreground">
                    PAGE {currentPage} OF {totalPages}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      iconName="ChevronLeft"
                      iconSize={14}
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      iconName="ChevronRight"
                      iconSize={14}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
        {/* User Detail Panel */}
        {selectedUser && (
          <UserDetailPanel
            user={selectedUser}
            onClose={() => setSelectedUser(null)}
            onUpdate={handleUserUpdate}
          />
        )}
        {/* Import Users Modal */}
        <ImportUsersModal
          isOpen={showImportModal}
          onClose={() => setShowImportModal(false)}
          onImport={handleImportUsers}
        />
      </div>
    </>
  );
};

export default UserAccountManagement;