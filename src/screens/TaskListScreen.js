import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  TextInput,
  Modal,
  SafeAreaView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AppLogo from '../components/AppLogo';
import {
  fetchTasksRequest,
  deleteTaskRequest,
  toggleTaskCompletionRequest,
  setFilter,
  setSortBy,
  setSortOrder,
  selectSortedTasks,
  selectTasksLoading,
  selectTasksError,
  selectTasksFilter,
  selectTasksSortBy,
  selectTasksSortOrder,
} from '../store/taskSlice';

const TaskListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectSortedTasks);
  const loading = useSelector(selectTasksLoading);
  const error = useSelector(selectTasksError);
  const filter = useSelector(selectTasksFilter);
  const sortBy = useSelector(selectTasksSortBy);
  const sortOrder = useSelector(selectTasksSortOrder);

  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = useCallback(() => {
    console.log('📋 Loading tasks...');
    dispatch(fetchTasksRequest());
  }, [dispatch]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadTasks();
    setRefreshing(false);
  }, [loadTasks]);

  const handleDeleteTask = (task) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteTaskRequest(task.id));
          },
        },
      ]
    );
  };

  const handleToggleCompletion = (task) => {
    dispatch(toggleTaskCompletionRequest(task.id));
  };

  const handleEditTask = (task) => {
    navigation.navigate('AddEditTask', { mode: 'edit', task });
  };

  const handleAddTask = () => {
    navigation.navigate('AddEditTask', { mode: 'add' });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'keyboard-arrow-up';
      case 'medium': return 'remove';
      case 'low': return 'keyboard-arrow-down';
      default: return 'remove';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  const renderTask = ({ item: task }) => (
    <View
      style={[
        styles.taskItem,
        task.completed && styles.completedTask,
        isOverdue(task.dueDate) && !task.completed && styles.overdueTask,
      ]}
    >
      <TouchableOpacity
        style={styles.taskContent}
        onPress={() => handleEditTask(task)}
        activeOpacity={0.7}
      >
        <View style={styles.taskHeader}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => handleToggleCompletion(task)}
            activeOpacity={0.6}
          >
            <Icon
              name={task.completed ? 'check-box' : 'check-box-outline-blank'}
              size={24}
              color={task.completed ? '#10b981' : '#6b7280'}
            />
          </TouchableOpacity>
          <View style={styles.taskInfo}>
            <Text
              style={[
                styles.taskTitle,
                task.completed && styles.completedText,
              ]}
            >
              {task.title}
            </Text>
            {task.description && (
              <Text
                style={[
                  styles.taskDescription,
                  task.completed && styles.completedText,
                ]}
              >
                {task.description}
              </Text>
            )}
          </View>
          <View style={styles.taskMeta}>
            <View
              style={[
                styles.priorityIndicator,
                { backgroundColor: getPriorityColor(task.priority) },
              ]}
            >
              <Icon
                name={getPriorityIcon(task.priority)}
                size={16}
                color="white"
              />
            </View>
          </View>
        </View>
        <View style={styles.taskFooter}>
          {task.dueDate && (
            <View style={styles.dueDateContainer}>
              <Icon
                name="schedule"
                size={14}
                color={isOverdue(task.dueDate) && !task.completed ? '#ef4444' : '#6b7280'}
              />
              <Text
                style={[
                  styles.dueDate,
                  isOverdue(task.dueDate) && !task.completed && styles.overdueText,
                ]}
              >
                {formatDate(task.dueDate)}
              </Text>
            </View>
          )}
          {task.category && (
            <View style={styles.categoryContainer}>
              <Icon name="label" size={14} color="#6366f1" />
              <Text style={styles.category}>#{task.category}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteTask(task)}
        activeOpacity={0.7}
      >
        <Icon name="delete" size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Icon name="assignment" size={72} color="#d1d5db" />
      </View>
      <Text style={styles.emptyTitle}>
        {searchQuery ? 'No matching tasks' : 'No tasks yet'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery
          ? 'Try adjusting your search terms'
          : 'Create your first task to get started with organizing your day'}
      </Text>
      {!searchQuery && (
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={handleAddTask}
          activeOpacity={0.8}
        >
          <Icon name="add" size={24} color="white" />
          <Text style={styles.addButtonText}>Create Task</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowFilterModal(false)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setShowFilterModal(false)}
      >
        <TouchableOpacity
          style={styles.modalContent}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filter Tasks</Text>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowFilterModal(false)}
            >
              <Icon name="close" size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>
          {['all', 'pending', 'completed'].map((filterOption) => (
            <TouchableOpacity
              key={filterOption}
              style={[
                styles.filterOption,
                filter === filterOption && styles.selectedFilter,
              ]}
              onPress={() => {
                dispatch(setFilter(filterOption));
                setShowFilterModal(false);
              }}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === filterOption && styles.selectedFilterText,
                ]}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              </Text>
              {filter === filterOption && (
                <Icon name="check" size={20} color="white" />
              )}
            </TouchableOpacity>
          ))}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );

  const renderSortModal = () => (
    <Modal
      visible={showSortModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowSortModal(false)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setShowSortModal(false)}
      >
        <TouchableOpacity
          style={styles.modalContent}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Sort Tasks</Text>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowSortModal(false)}
            >
              <Icon name="close" size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>
          {[
            { key: 'createdAt', label: 'Date Created', icon: 'schedule' },
            { key: 'dueDate', label: 'Due Date', icon: 'event' },
            { key: 'priority', label: 'Priority', icon: 'flag' },
            { key: 'title', label: 'Title', icon: 'title' },
          ].map((sortOption) => (
            <TouchableOpacity
              key={sortOption.key}
              style={[
                styles.filterOption,
                sortBy === sortOption.key && styles.selectedFilter,
              ]}
              onPress={() => {
                dispatch(setSortBy(sortOption.key));
                setShowSortModal(false);
              }}
              activeOpacity={0.7}
            >
              <View style={styles.sortOptionContent}>
                <Icon
                  name={sortOption.icon}
                  size={20}
                  color={sortBy === sortOption.key ? 'white' : '#6b7280'}
                />
                <Text
                  style={[
                    styles.filterText,
                    sortBy === sortOption.key && styles.selectedFilterText,
                  ]}
                >
                  {sortOption.label}
                </Text>
              </View>
              {sortBy === sortOption.key && (
                <Icon name="check" size={20} color="white" />
              )}
            </TouchableOpacity>
          ))}
          <View style={styles.sortOrderContainer}>
            <Text style={styles.sortOrderTitle}>Order</Text>
            <View style={styles.sortOrderButtons}>
              <TouchableOpacity
                style={[
                  styles.sortOrderButton,
                  sortOrder === 'asc' && styles.selectedSortOrder,
                ]}
                onPress={() => dispatch(setSortOrder('asc'))}
                activeOpacity={0.7}
              >
                <Icon
                  name="keyboard-arrow-up"
                  size={18}
                  color={sortOrder === 'asc' ? 'white' : '#6b7280'}
                />
                <Text
                  style={[
                    styles.sortOrderText,
                    sortOrder === 'asc' && styles.selectedSortOrderText,
                  ]}
                >
                  Ascending
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.sortOrderButton,
                  sortOrder === 'desc' && styles.selectedSortOrder,
                ]}
                onPress={() => dispatch(setSortOrder('desc'))}
                activeOpacity={0.7}
              >
                <Icon
                  name="keyboard-arrow-down"
                  size={18}
                  color={sortOrder === 'desc' ? 'white' : '#6b7280'}
                />
                <Text
                  style={[
                    styles.sortOrderText,
                    sortOrder === 'desc' && styles.selectedSortOrderText,
                  ]}
                >
                  Descending
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <AppLogo size={32} showText={false} />
          <Text style={styles.headerTitle}>TaskTrac</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Icon name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#6b7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilterModal(true)}
        >
          <Icon name="filter-list" size={20} color="#6366f1" />
          <Text style={styles.filterButtonText}>Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowSortModal(true)}
        >
          <Icon name="sort" size={20} color="#6366f1" />
          <Text style={styles.filterButtonText}>Sort</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks.filter(task =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase())
        )}
        renderItem={renderTask}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContainer}
      />

      {renderFilterModal()}
      {renderSortModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#6366f1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 0.5,
    marginLeft: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  filterButtonText: {
    marginLeft: 4,
    color: '#6366f1',
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  taskItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  completedTask: {
    opacity: 0.6,
    backgroundColor: '#f3f4f6',
  },
  overdueTask: {
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  taskContent: {
    flex: 1,
    padding: 16,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: 12,
    marginTop: 2,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  taskMeta: {
    alignItems: 'center',
  },
  priorityIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dueDate: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  overdueText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '500',
    marginLeft: 4,
  },
  deleteButton: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    borderLeftWidth: 1,
    borderLeftColor: '#fecaca',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366f1',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 0,
    width: '85%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  modalCloseButton: {
    padding: 4,
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginHorizontal: 20,
    marginVertical: 4,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
  },
  selectedFilter: {
    backgroundColor: '#6366f1',
  },
  filterText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  selectedFilterText: {
    color: 'white',
    fontWeight: '600',
  },
  sortOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortOrderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  sortOrderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  sortOrderButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  sortOrderButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedSortOrder: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  sortOrderText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    marginLeft: 6,
  },
  selectedSortOrderText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default TaskListScreen;
