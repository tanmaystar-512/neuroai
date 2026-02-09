// Neural Network 3D Visualization
class NeuralNetwork3D {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.neurons = [];
        this.connections = [];
        this.animationId = null;
        this.mouseX = 0;
        this.mouseY = 0;
        
        this.init();
    }
    
    init() {
        const container = document.getElementById('three-container');
        if (!container) return;
        
        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setClearColor(0x000000, 0);
        container.appendChild(this.renderer.domElement);
        
        // Camera position
        this.camera.position.z = 30;
        
        // Create neural network
        this.createNeurons();
        this.createConnections();
        
        // Event listeners
        window.addEventListener('resize', () => this.onWindowResize());
        container.addEventListener('mousemove', (e) => this.onMouseMove(e));
        
        this.animate();
    }
    
    createNeurons() {
        const neuronGeometry = new THREE.SphereGeometry(0.5, 32, 32);
        
        // Create 50 neurons in a brain-like structure
        for (let i = 0; i < 50; i++) {
            const material = new THREE.MeshPhongMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5),
                emissive: new THREE.Color().setHSL(Math.random(), 0.7, 0.3),
                shininess: 100
            });
            
            const neuron = new THREE.Mesh(neuronGeometry, material);
            
            // Create brain-like structure
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const radius = 5 + Math.random() * 10;
            
            neuron.position.x = radius * Math.sin(phi) * Math.cos(theta);
            neuron.position.y = radius * Math.sin(phi) * Math.sin(theta);
            neuron.position.z = radius * Math.cos(phi);
            
            neuron.userData = {
                originalPosition: neuron.position.clone(),
                activity: Math.random(),
                id: i
            };
            
            this.neurons.push(neuron);
            this.scene.add(neuron);
        }
    }
    
    createConnections() {
        // Create connections between nearby neurons
        for (let i = 0; i < this.neurons.length; i++) {
            for (let j = i + 1; j < this.neurons.length; j++) {
                const distance = this.neurons[i].position.distanceTo(this.neurons[j].position);
                if (distance < 8) {
                    const connection = this.createConnection(
                        this.neurons[i].position,
                        this.neurons[j].position
                    );
                    this.connections.push(connection);
                    this.scene.add(connection);
                }
            }
        }
    }
    
    createConnection(start, end) {
        const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
        const material = new THREE.LineBasicMaterial({
            color: 0x00ff88,
            opacity: 0.3,
            transparent: true
        });
        return new THREE.Line(geometry, material);
    }
    
    stimulateNeurons() {
        // Random stimulation effect
        this.neurons.forEach(neuron => {
            const activity = Math.random();
            neuron.scale.setScalar(1 + activity);
            neuron.material.emissiveIntensity = activity;
        });
    }
    
    resetNetwork() {
        this.neurons.forEach(neuron => {
            neuron.position.copy(neuron.userData.originalPosition);
            neuron.scale.setScalar(1);
            neuron.material.emissiveIntensity = 0.3;
        });
    }
    
    onMouseMove(event) {
        const container = document.getElementById('three-container');
        const rect = container.getBoundingClientRect();
        this.mouseX = ((event.clientX - rect.left) / container.clientWidth) * 2 - 1;
        this.mouseY = -((event.clientY - rect.top) / container.clientHeight) * 2 + 1;
    }
    
    onWindowResize() {
        const container = document.getElementById('three-container');
        this.camera.aspect = container.clientWidth / container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.clientWidth, container.clientHeight);
    }
    
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        // Rotate camera based on mouse
        this.camera.position.x += (this.mouseX * 10 - this.camera.position.x) * 0.05;
        this.camera.position.y += (-this.mouseY * 10 - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);
        
        // Animate neurons
        this.neurons.forEach(neuron => {
            neuron.rotation.x += 0.01;
            neuron.rotation.y += 0.01;
        });
        
        // Update connections
        this.connections.forEach(connection => {
            const opacity = 0.3 + Math.sin(Date.now() * 0.001) * 0.2;
            connection.material.opacity = opacity;
        });
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize neural network
let neuralNetwork = null;

function initializeNeuralNetwork() {
    if (!neuralNetwork) {
        neuralNetwork = new NeuralNetwork3D();
    }
}

function stimulateNeurons() {
    if (neuralNetwork) {
        neuralNetwork.stimulateNeurons();
    }
}

function resetNetwork() {
    if (neuralNetwork) {
        neuralNetwork.resetNetwork();
    }
}

// Export insights functionality
function exportInsights() {
    const insights = {
        timestamp: new Date().toISOString(),
        neuralActivity: neuralNetwork ? neuralNetwork.neurons.length : 0,
        connections: neuralNetwork ? neuralNetwork.connections.length : 0
    };
    
    const blob = new Blob([JSON.stringify(insights, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'neurovision-insights.json';
    a.click();
    URL.revokeObjectURL(url);
}
