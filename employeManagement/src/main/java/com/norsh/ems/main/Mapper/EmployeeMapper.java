package com.norsh.ems.main.Mapper;

import com.norsh.ems.main.Dto.EmployeeDto;
import com.norsh.ems.main.Entity.Employee;

public class EmployeeMapper {
    public static EmployeeDto mapToEmployeeDto(Employee employee){
        EmployeeDto dto=new EmployeeDto();
        dto.setId(employee.getId());
        dto.setFirstName(employee.getFirstName());
        dto.setLastName(employee.getLastName());
        dto.setEmail(employee.getEmail());

         return dto;
         
    }
    public static Employee mapToEmployee(EmployeeDto employeeDto){
        Employee emp=new Employee();
        emp.setId(employeeDto.getId());
        emp.setFirstName(employeeDto.getFirstName());
        emp.setLastName(employeeDto.getLastName());
        emp.setEmail(employeeDto.getEmail());

        return emp;
    }

}
