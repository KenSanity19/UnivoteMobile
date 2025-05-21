import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#032858',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white'
  },
  vStyle: {
    color: '#FFC72C'
  },
  tagline: {
    color: 'white',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center'
  },
  highlight: {
    color: '#FFC72C',
    fontWeight: 'bold'
  },
  input: {
    width: '90%',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20
  },
  passwordWrapper: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingRight: 40,
  },
  passwordInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#000'
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
    zIndex: 1,
  },
  optionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  rememberText: {
    color: 'white',
    fontSize: 14
  },
  forgotPassword: {
    color: '#FFC72C',
    fontSize: 14,
    fontWeight: 'bold'
  },
  signInButton: {
    backgroundColor: '#FFC72C',
    paddingVertical: 12,
    paddingHorizontal: 50,
    marginBottom:25,
    borderRadius: 8
  },
  signInText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002D62'
  },
  signUpButton: {
    backgroundColor: '#FFC72C',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 8,
    marginTop: 15,
  },
  signUpText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002D62',
    textAlign: 'center',
  },
  newToText: {
    color: 'white',
    fontSize: 14,
    marginTop: 15,
  },
  applyRegistrationText: {
    fontWeight: 'bold',
    color: '#FFC72C',
  }
});

export default styles;
