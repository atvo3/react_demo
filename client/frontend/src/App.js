import '@progress/kendo-theme-default/dist/all.css';
import { Button } from '@progress/kendo-react-buttons';
import logo from './logo.svg';
import './App.css';


function App() {
  return (
    <div className="App">
      <div class="h-screen m-0">
        <div class="flex flex-col min-h-screen">
          <nav class="bg-gray-800 text-white p-4">
          </nav>
          <div class="flex flex-1">
            <aside class="w-64 bg-gray-900 text-white p-4">
              <ul class="space-y-2">
                <li class="hover:bg-gray-700 p-2 rounded cursor-pointer">Kendo React</li>
                <li class="hover:bg-gray-700 p-2 rounded cursor-pointer">Calculators</li>
                <li class="hover:bg-gray-700 p-2 rounded cursor-pointer">About Me</li>
                <li class="hover:bg-gray-700 p-2 rounded cursor-pointer">Settings</li>
              </ul>
            </aside>
            <div class="flex flex-1">
              <main class="flex-1 p-4 bg-gray-100">
                Main content goes here
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
