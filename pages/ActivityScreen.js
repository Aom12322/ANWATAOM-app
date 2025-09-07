import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const mockActivities = [
  { id: '1', text: 'ไปร้านกาแฟ' },
  { id: '2', text: 'ประชุมกับลูกค้า' },
  { id: '3', text: 'ส่งอีเมลโปรเจกต์' },
  { id: '4', text: 'แก้ไขโค้ด' },
];

const ActivityScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>รายการ Activity</Text>
      <FlatList
        data={mockActivities}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default ActivityScreen;