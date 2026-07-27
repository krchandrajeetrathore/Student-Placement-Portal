let app = angular.module('placementApp', []);

// ---- Service: talks to the real API using $http ----
app.service("storageService", function($http) {
  let API_URL = "https://6a670ef2189fe5869eb6e8f6.mockapi.io/students";

  this.getStudents = function() {
    return $http.get(API_URL);
  };

  this.addStudent = function(student) {
    return $http.post(API_URL, student);
  };

  this.updateStudent = function(student) {
    return $http.put(API_URL + "/" + student.id, student);
  };

  this.deleteStudent = function(id) {
    return $http.delete(API_URL + "/" + id);
  };
});

// ---- Controller ----
app.controller('MainCtrl', function($scope, storageService) {
  var vm = this;
  vm.tab = 'students';
  vm.today = new Date().toDateString();
  vm.branches = ['Cloud Computing', 'Computer Science', 'IT', 'Mechanical', 'Civil', 'Electrical'];

  vm.students = [];
  vm.studentForm = {};
  vm.editingStudent = null;

  // Drives stay local for now (no API given for drives yet)
  vm.drives = [
    { id: 1, company: 'Infosys', role: 'Software Engineer', package: 6.5, date: '2026-08-10', branch: 'Computer Science', minCgpa: 7.0 },
    { id: 2, company: 'Google Cloud', role: 'Cloud Support Engineer', package: 12, date: '2026-08-20', branch: 'Cloud Computing', minCgpa: 8.0 }
  ];
  vm.driveForm = {};
  vm.editingDrive = null;

  // ---- Load students from API ----
  vm.loadData = function() {
    storageService.getStudents().then(function(response) {
      vm.students = response.data;
    });
  };

  vm.loadData(); // initial load

  // ---- Students: Add / Update via API ----
  vm.saveStudent = function() {
    if (vm.editingStudent) {
      // update existing
      vm.studentForm.id = vm.editingStudent.id;
      storageService.updateStudent(vm.studentForm).then(function() {
        alert("Student updated successfully!");
        vm.editingStudent = null;
        vm.studentForm = {};
        vm.loadData();
      });
    } else {
      // add new
      storageService.addStudent(vm.studentForm).then(function() {
        alert("Student added successfully!");
        vm.studentForm = {};
        vm.loadData();
      });
    }
  };

  vm.editStudent = function(s) {
    vm.editingStudent = s;
    vm.studentForm = angular.copy(s);
  };

  vm.cancelEdit = function() {
    vm.editingStudent = null;
    vm.studentForm = {};
  };

  vm.deleteStudent = function(s) {
    storageService.deleteStudent(s.id).then(function() {
      vm.loadData();
    });
  };

  vm.countByStatus = function(status) {
    return vm.students.filter(function(s) { return s.status === status; }).length;
  };

  vm.studentFilter = function() {
    var term = (vm.search || '').toLowerCase();
    return function(s) {
      return !term || s.name.toLowerCase().indexOf(term) !== -1 || s.roll.toLowerCase().indexOf(term) !== -1;
    };
  };

  // ---- Drives (local only, no API yet) ----
  vm.saveDrive = function() {
    if (vm.editingDrive) {
      angular.extend(vm.editingDrive, vm.driveForm);
      vm.editingDrive = null;
    } else {
      var newD = angular.copy(vm.driveForm);
      newD.id = Date.now();
      vm.drives.push(newD);
    }
    vm.driveForm = {};
  };

  vm.editDrive = function(d) {
    vm.editingDrive = d;
    vm.driveForm = angular.copy(d);
  };

  vm.cancelDriveEdit = function() {
    vm.editingDrive = null;
    vm.driveForm = {};
  };

  vm.deleteDrive = function(d) {
    vm.drives = vm.drives.filter(function(x) { return x.id !== d.id; });
  };
});
