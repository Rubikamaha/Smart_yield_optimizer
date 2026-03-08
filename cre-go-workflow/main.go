package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

// Config represents workflow configuration
type Config struct {
	APIUrl string `json:"api_url"`
	Limit  int    `json:"limit"`
}

// Protocol represents DeFiLlama protocol data
type Protocol struct {
	ID       string  `json:"id"`
	Name     string  `json:"name"`
	Symbol   string  `json:"symbol"`
	Category string  `json:"category"`
	TVL      float64 `json:"tvl"`
}

func main() {
	// 1. Read configuration
	configPath := "config.json"
	var config Config
	
	configData, err := os.ReadFile(configPath)
	if err == nil {
		json.Unmarshal(configData, &config)
	}

	// Default fallback values
	if config.APIUrl == "" {
		config.APIUrl = "https://api.llama.fi/protocols"
	}
	if config.Limit == 0 {
		config.Limit = 10
	}

	// 2. Fetch data from DeFiLlama API
	resp, err := http.Get(config.APIUrl)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error fetching from DeFiLlama: %v\n", err)
		os.Exit(1)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error reading response body: %v\n", err)
		os.Exit(1)
	}

	// 3. Parse the data
	var allProtocols []Protocol
	if err := json.Unmarshal(body, &allProtocols); err != nil {
		fmt.Fprintf(os.Stderr, "Error parsing JSON: %v\n", err)
		os.Exit(1)
	}

	// 4. Limit the results
	limit := config.Limit
	if len(allProtocols) < limit {
		limit = len(allProtocols)
	}
	
	resultData := allProtocols[:limit]

	// 5. Output the result
	// The CRE workflow evaluates standard output (stdout)
	outputJSON, err := json.MarshalIndent(resultData, "", "  ")
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error marshaling output: %v\n", err)
		os.Exit(1)
	}

	fmt.Println(string(outputJSON))
}
