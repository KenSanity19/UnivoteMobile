import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#4A90E2', 
    justifyContent: 'space-between', // Ensures footer is at the bottom
  },
  header: {
    backgroundColor: '#FFC72C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 50,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  notificationContainer: {
    backgroundColor: '#4A90E2',
    padding: 20,
    alignItems: 'center',
  },
  notificationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  notificationBox: {
    backgroundColor: '#FFC72C',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  notificationText: {
    color: 'black',
    fontSize: 14,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
});

export default styles;
