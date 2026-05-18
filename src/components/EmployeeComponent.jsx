import React, { useState, useEffect } from 'react'
import { createEmployee, getEmployeeById, updateEmployee } from '../Service/EmployeeService'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const { id } = useParams();

    const [error, setError] = useState({
    firstName: '',
    lastName: '',
    email: ''
    })    
    const navigate= useNavigate();

    useEffect(() => {
        if (id) {
            getEmployeeById(id).then((response) => {    
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.log(error);
            });
        }
    }, [id]); 

    function handleFirstNameChange(event){
        setFirstName(event.target.value)
    }
    function handleLastNameChange(event){
        setLastName(event.target.value)
    }
    function handleEmailChange(event){
        setEmail(event.target.value)
    }

    function saveandUpdateEmployee(event){
        event.preventDefault();
       if(validateform()){
         const employee = {
        firstName,
        lastName,
        email
    }
    if(id){
        updateEmployee(id, employee).then((response) => {
            console.log(response.data); 
            navigate('/employees');
        }).catch(error => {
            console.log(error);
        });
    } else {

    createEmployee(employee).then((response) => {
        console.log(response.data);
        navigate('/employees');
    }).catch(error => {
        console.log(error);
    });
    
    }
}
}

    function validateform() {
        let isValid = true;
        const Errorcopy = { ... error };
        if (firstName.trim()) {
            Errorcopy.firstName = '';
        } else {
            Errorcopy.firstName = 'First Name is required';
            isValid = false;
        }
        if (lastName.trim()) { 
            Errorcopy.lastName = '';
        } else {
            Errorcopy.lastName = 'Last Name is required';
            isValid = false;
        }   
        if (email.trim()) {
            Errorcopy.email = '';
        } else {
            Errorcopy.email = 'Email is required';
            isValid = false;
        }   
        setError(Errorcopy);
        return isValid;
    }  

    function pageTitle(id){
        if(id){
            return <h2 className='text-center'>Update Employee</h2>
        }   else {
            return <h2 className='text-center'>Add Employee</h2>
        }
    }


  return (
    <div className="container">
        <br />
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                {
                pageTitle(id)
                }
                <div className='card-body'>
                    <form onSubmit={saveandUpdateEmployee}>
                        <div className='form-group mb-2'>
                            <label className='form-label'>First Name:</label>
                            <input 
                                type='text'
                                placeholder='Enter First Name'
                                name='firstName'
                                className={`form-control ${error.firstName ? 'is-invalid' : ''}`}
                                value={firstName}
                                onChange={handleFirstNameChange}
                            />
                            {error.firstName && <div className='invalid-feedback'>{error.firstName}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Last Name:</label>
                            <input
                                type='text'
                                placeholder='Enter Last Name'
                                name='lastName'
                                className={`form-control ${error.lastName ? 'is-invalid' : ''}`}
                                value={lastName}
                                onChange={handleLastNameChange}
                            /> 
                                {error.lastName && <div className='invalid-feedback'>{error.lastName}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Email Id:</label>
                            <input
                                type='text'
                                placeholder='Enter Email Id'
                                name='email'
                                className={`form-control ${error.email ? 'is-invalid' : ''}`}
                                value={email}
                                onChange={handleEmailChange}
                            /> 
                            {error.email && <div className='invalid-feedback'>{error.email}</div>}
                        </div>
                        <button type="submit" className='btn btn-success' >Submit</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EmployeeComponent