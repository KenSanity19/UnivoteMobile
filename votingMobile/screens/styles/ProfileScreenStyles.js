import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 20 },
  profileHeader: {
    backgroundColor: '#FFC72C',
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  profilePictureContainer: { marginBottom: 10 },
  changePictureButton: {
    backgroundColor: '#002D62',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginBottom: 8,
  },
  buttonText: { color: 'white', fontSize: 14 },
  editProfileButton: { flexDirection: 'row', alignItems: 'center' },
  editProfileText: { fontSize: 14, marginLeft: 5 },
  infoContainer: {
    backgroundColor: '#002D62',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  infoText: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
  },
  label: { fontWeight: 'bold' },
  verifiedText: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 10,
  },
  logoutButton: {
    marginTop: 20,
    backgroundColor: '#002D62',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default styles;
