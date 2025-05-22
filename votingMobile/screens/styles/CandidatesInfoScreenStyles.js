import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: '#002D62',
    height: 180,
    justifyContent: 'flex-start',
    paddingTop: 40,
    paddingHorizontal: 15,
    position: 'relative',
  },
  arrow: {
    position: 'absolute',
    left: 15,
    top: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 50,
    marginTop: 45,
    bottom: 30,
  },
  profileWrapper: {
    position: 'absolute',
    top: 130,
    alignSelf: 'center',
    zIndex: 1,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: 'white',
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ccc',
    borderWidth: 3,
    borderColor: 'white',
  },
  content: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
    color: '#002D62',
  },
  position: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    color: '#002D62',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    color: '#002D62',
  },
  sectionBox: {
    backgroundColor: '#FFC72C',
    padding: 10,
    borderRadius: 8,
    marginTop: 15,
    marginBottom: 5,
    width: '90%',
  },
  sectionContent: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default styles;
