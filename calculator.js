let calculation = localStorage.getItem('calculation') || ''; 
      calculationUpdate();

      function updateCalculation(value) {
        calculation += value;
        //console.log(calculation);
        localStorage.setItem('calculation',calculation);

        function saveCalculation() {
          localStorage.setItem('calculation',calculation);
        }
        calculationUpdate();
      }

      function calculationUpdate() {
        document.querySelector('.js-show-calculation')
          .innerHTML = `${calculation}`
      }