import Navbar from '@/components/Navbar';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';

const Register = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-24">
        <RegistrationForm />
      </div>
      <Footer />
    </div>
  );
};

export default Register;
