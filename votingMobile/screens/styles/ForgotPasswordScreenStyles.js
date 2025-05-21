import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#002D62',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20,
  },
  upperContainer: {
    marginTop: 40,
    marginBottom: 30,
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
    textAlign: 'center',
  },
  vStyle: {
    color: '#FFC72C',
  },
  tagline: {
    color: 'white',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center',
  },
  highlight: {
    color: '#FFC72C',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  instructions: {
    color: 'white',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: 300,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20,
    color: '#000',
  },
  resetButton: {
    backgroundColor: '#FFC72C',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 8,
    marginBottom: 15,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002D62',
    textAlign: 'center',
  },
  backButton: {
    paddingVertical: 15,
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFC72C',
    textAlign: 'center',
  },
  middleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayContent: {
    backgroundColor: '#FFC72C',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 5,
  },
  closeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#002D62',
  },
  overlayTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#002D62',
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#002D62',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
  },
  submitButtonText: {
    color: '#FFC72C',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default styles;
