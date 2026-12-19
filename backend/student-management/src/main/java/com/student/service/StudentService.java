package com.student.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.student.entity.Student;
import com.student.exception.StudentNotFoundException;
import com.student.repository.StudentRepository;

@Service
public class StudentService {

	private final StudentRepository studentRepository;

	public StudentService(StudentRepository studentRepository) {
		this.studentRepository = studentRepository;
	}

	// add
	public Student addStudent(Student student) {
		return studentRepository.save(student);
	}

	// GetAll
	public List<Student> getAllStudents() {
		return studentRepository.findAll();
	}

	// GetByID
	public Optional<Student> getStudentById(Long id) {
		return studentRepository.findById(id);
	}

	// Update student
	public Student updateStudent(Long id, Student updatedStudent) {
		Optional<Student> stu = studentRepository.findById(id);

		if (stu.isPresent()) {

			Student existingStudent = stu.get();

			existingStudent.setName(updatedStudent.getName());
			existingStudent.setEmail(updatedStudent.getEmail());
			existingStudent.setCourse(updatedStudent.getCourse());

			return studentRepository.save(existingStudent);
		} else {
			throw new StudentNotFoundException("Student not found with ID: " + id);
		}
	}

	// Delete student

	public void deleteStudent(Long id) {
		Optional<Student> stu = studentRepository.findById(id);

		if (stu.isPresent()) {
			studentRepository.deleteById(id);
		} else {
			throw new StudentNotFoundException("Student not found with ID: " + id);
		}

	}

}