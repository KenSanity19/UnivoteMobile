import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#032858',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center', 
    color: '#FFC72C',
  },
  input: {
    height: 50,
    borderColor: '#FFC72C',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#000',
    backgroundColor: '#fff',
  },
  signUpButton: {
    backgroundColor: '#FFC72C',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  signUpButtonText: {
    color: '#002D62',
    fontWeight: 'bold',
    fontSize: 16,
    textShadowColor: '#B37400',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFC72C',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  message: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#002D62',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#002D62',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFC72C',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default styles;
