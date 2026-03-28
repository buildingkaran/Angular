var app = angular.module('todoApp', []);

app.controller('TodoController', function($scope) {
  $scope.tasks = ["Learn AngularJS", "Build a project"];

  $scope.addTask = function() {
    if ($scope.newTask) {
      $scope.tasks.push($scope.newTask);
      $scope.newTask = "";
    }
  };

  $scope.removeTask = function(index) {
    $scope.tasks.splice(index, 1);
  };
});
